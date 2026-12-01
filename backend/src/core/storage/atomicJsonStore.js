import fs from 'node:fs/promises';
import path from 'node:path';

export async function readJsonStore(filePath, fallback = []) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function appendJsonStore(filePath, record) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  const current = await readJsonStore(filePath, []);
  current.push(record);
  const tmpPath = `${filePath}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(current, null, 2), 'utf8');
  await fs.rename(tmpPath, filePath);
  return record;
}
