# Portal Ciudadano — Rodolfo Mariano Adrianzén Castañeda (La Perla, Callao)

Portal web institucional de gestión municipal (2023–2026) construido bajo **Topología A (NPM Workspaces)**: `packages/shared`, `backend` y `frontend`.

## Inicio rápido
- **Local:** Doble clic en `arrancar_servidor.bat` o ejecutar `npm run dev`
- **Compartir enlace público temporal (Cloudflare Tunnel):** Doble clic en `crear_link_temporal.bat` o ejecutar `npm run tunnel`

## Calidad y pruebas
- `npm test` — Suite Vitest (SEO, esquemas Zod, slugs, Ley N° 29733 y sanitización)
- `npm run lint` — Verificación Anti God-Files (< 150 líneas/archivo)
- `npm run build` — Compilación de producción Vite + Tailwind CSS

**Autor Oficial:** Ricardo Alonso Rodriguez Malaver (DNI: 74909613)
