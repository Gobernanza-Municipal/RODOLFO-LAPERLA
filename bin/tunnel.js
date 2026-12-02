import { spawn, exec, execSync } from 'node:child_process';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import dns from 'node:dns';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const BIN_DIR = path.join(ROOT_DIR, 'bin');
const CLOUDFLARED_BIN = path.join(BIN_DIR, 'cloudflared.exe');
const VITE_BIN = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

function getLocalIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return '127.0.0.1';
}

function fetchBody(port, urlPath = '/') {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}${urlPath}`, (res) => {
      let body = '';
      res.on('data', (c) => { body += c.toString(); });
      res.on('end', () => resolve({ ok: true, status: res.statusCode, body }));
    });
    req.on('error', () => resolve({ ok: false, status: 0, body: '' }));
    req.setTimeout(1500, () => {
      try { req.destroy(); } catch {}
      resolve({ ok: false, status: 0, body: '' });
    });
  });
}

function isPortFree(port) {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.once('error', () => resolve(false));
    srv.once('listening', () => { srv.close(() => resolve(true)); });
    srv.listen(port);
  });
}

async function findFreePort(startPort) {
  for (let p = startPort; p < startPort + 40; p += 1) {
    if (await isPortFree(p)) return p;
  }
  throw new Error(`No se encontró un puerto libre desde ${startPort}`);
}

async function waitForPublicDns(hostname, maxAttempts = 20) {
  const resolver = new dns.promises.Resolver();
  resolver.setServers(['1.1.1.1', '8.8.8.8']);
  for (let i = 0; i < maxAttempts; i += 1) {
    try {
      const addrs = await resolver.resolve4(hostname);
      if (addrs && addrs.length) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 1500));
  }
  return false;
}

async function waitForHttp(port, urlPath = '/', maxAttempts = 45) {
  for (let i = 0; i < maxAttempts; i += 1) {
    const res = await fetchBody(port, urlPath);
    if (res.ok) return true;
    await new Promise((r) => setTimeout(r, 350));
  }
  return false;
}

async function ensureServers(childProcs) {
  const existingWeb = await fetchBody(5173, '/');
  const existingApi = await fetchBody(4000, '/api/portal');
  const isThisWeb = existingWeb.ok && /la\s*perla|rodolfo\s*adrianz/i.test(existingWeb.body);
  const isThisApi = existingApi.ok && /la\s*perla|rodolfo/i.test(existingApi.body);

  if (isThisWeb && isThisApi) {
    console.log('[1/3] ✓ Backend (:4000) y Frontend (:5173) de RODOLFO-LAPERLA ya activos.');
    return { apiPort: 4000, webPort: 5173 };
  }

  console.log('[1/3] Iniciando servidores locales de RODOLFO-LAPERLA...');
  const apiPort = isThisApi ? 4000 : await findFreePort(4000);
  const webPort = isThisWeb ? 5173 : await findFreePort(5173);

  if (!isThisApi) {
    const apiProc = spawn(process.execPath, ['src/server.js'], {
      cwd: path.join(ROOT_DIR, 'backend'),
      stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env, PORT: String(apiPort), CORS_ORIGIN: `http://localhost:${webPort}` }
    });
    apiProc.stderr.on('data', (d) => process.stderr.write(`[API] ${d}`));
    childProcs.push(apiProc);
    if (!(await waitForHttp(apiPort, '/api/portal', 30))) {
      throw new Error(`El backend no respondió en http://127.0.0.1:${apiPort}`);
    }
    console.log(`      ✓ Backend API listo en http://127.0.0.1:${apiPort}`);
  }

  if (!isThisWeb) {
    const webArgs = fs.existsSync(VITE_BIN)
      ? [VITE_BIN, '--host', '--port', String(webPort), '--strictPort']
      : null;
    const webProc = webArgs
      ? spawn(process.execPath, webArgs, {
          cwd: path.join(ROOT_DIR, 'frontend'),
          stdio: ['ignore', 'ignore', 'pipe'],
          env: { ...process.env, VITE_API_TARGET: `http://127.0.0.1:${apiPort}` }
        })
      : spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['--workspace=frontend', 'run', 'dev', '--', '--host', '--port', String(webPort), '--strictPort'], {
          cwd: ROOT_DIR,
          stdio: ['ignore', 'ignore', 'pipe'],
          shell: true,
          env: { ...process.env, VITE_API_TARGET: `http://127.0.0.1:${apiPort}` }
        });
    webProc.stderr.on('data', (d) => process.stderr.write(`[WEB] ${d}`));
    childProcs.push(webProc);
    if (!(await waitForHttp(webPort, '/', 45))) {
      throw new Error(`El frontend Vite no respondió en http://127.0.0.1:${webPort}`);
    }
    console.log(`      ✓ Frontend Web listo en http://127.0.0.1:${webPort}`);
  }

  return { apiPort, webPort };
}

async function main() {
  try { execSync('taskkill /f /im cloudflared.exe 2>nul', { stdio: 'ignore', shell: true }); } catch {}
  const childProcs = [];
  const { webPort } = await ensureServers(childProcs);

  console.log('\n[2/3] Verificando componente Cloudflare Tunnel...');
  if (!fs.existsSync(BIN_DIR)) fs.mkdirSync(BIN_DIR, { recursive: true });
  if (!fs.existsSync(CLOUDFLARED_BIN)) {
    console.log('      Descargando cloudflared.exe...');
    execSync(
      `curl -L -o "${CLOUDFLARED_BIN}" https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe`,
      { stdio: 'inherit' }
    );
  }
  console.log('      ✓ Componente Cloudflare listo.');

  console.log(`\n[3/3] Conectando con Cloudflare Tunnel hacia http://127.0.0.1:${webPort} (HTTP/2)...\n`);
  const tunnel = spawn(
    CLOUDFLARED_BIN,
    ['tunnel', '--url', `http://127.0.0.1:${webPort}`, '--protocol', 'http2', '--no-autoupdate'],
    { cwd: ROOT_DIR }
  );
  let urlDetected = false;
  let fullBuffer = '';
  const localIp = getLocalIp();

  const onData = async (data) => {
    const chunk = data.toString();
    fullBuffer += chunk;
    if (urlDetected) return;
    const match = fullBuffer.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
    if (!match) return;
    urlDetected = true;
    const publicUrl = match[0];
    try {
      const clipProc = spawn('clip', { stdio: ['pipe', 'ignore', 'ignore'] });
      clipProc.stdin.write(publicUrl);
      clipProc.stdin.end();
    } catch {}
    console.log('='.repeat(72));
    console.log('  🌐 ¡ENLACE TEMPORAL DE RODOLFO-LAPERLA GENERADO!');
    console.log('='.repeat(72));
    console.log(`\n  🌍 ENLACE PÚBLICO (WhatsApp / Internet): ${publicUrl}`);
    console.log(`  🗺️  GEOVISOR 3D DIRECTO:                 ${publicUrl}/geovisor`);
    console.log(`  📱 ENLACE LOCAL WI-FI:                  http://${localIp}:${webPort}`);
    console.log('  📋 ¡Copiado automáticamente al portapapeles!\n');
    console.log('='.repeat(72));
    const { hostname } = new URL(publicUrl);
    console.log('  ⏳ Esperando propagación DNS de Cloudflare (5–15 segundos)...');
    await waitForPublicDns(hostname, 20);
    await new Promise((r) => setTimeout(r, 2500));
    try { execSync('ipconfig /flushdns', { stdio: 'ignore', shell: true }); } catch {}
    console.log('  ✅ DNS propagado y listo. Abriendo navegador...');
    try { exec(`start "" "${publicUrl}"`); } catch {}
    console.log('\n  📌 Mantén esta ventana abierta mientras compartas el enlace (Ctrl+C para cerrar).\n');
  };

  tunnel.stdout.on('data', onData);
  tunnel.stderr.on('data', onData);
  tunnel.on('exit', (code) => {
    if (!urlDetected) {
      console.error(`\n[!] cloudflared se cerró inesperadamente (código ${code}).`);
      console.error(fullBuffer.slice(-600));
      cleanup();
    }
  });

  const cleanup = () => {
    try { tunnel.kill(); } catch {}
    for (const p of childProcs) { try { p.kill(); } catch {} }
    process.exit(0);
  };
  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
}

main().catch((err) => {
  console.error('\n[!] Error al generar enlace temporal:', err.message);
  process.exit(1);
});
