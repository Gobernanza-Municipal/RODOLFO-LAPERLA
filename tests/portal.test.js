import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  portalMeta,
  ejesGestion,
  obrasEmblematicas,
  LA_PERLA_DISTRICT_BOUNDARY,
  TERRITORIO_POINTS,
  MAPA_OBRAS_PUNTOS,
  MANIFESTO_TEXT,
  COMPARADOR_OBRAS,
  LEGADO_STACK_OBRAS,
  SERVICIOS_CHART_SERIES,
  INFOGRAFIAS_ITEMS,
  portalCollectionSchema,
  contactoInputSchema,
  sanitizeText
} from '../packages/shared/src/index.js';

describe('Portal Rodolfo Adrianzén — La Perla', () => {
  it('valida la integridad SEO y metadatos en frontend/index.html', () => {
    const html = fs.readFileSync(path.resolve('frontend/index.html'), 'utf8');
    expect(html).toContain('<title>');
    expect(html).toContain('name="description"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('rel="icon" type="image/svg+xml" href="/favicon.svg"');
  });

  it('valida las colecciones compartidas con Zod y unicidad de slugs', () => {
    const parsed = portalCollectionSchema.parse({ ejes: ejesGestion, obras: obrasEmblematicas });
    const slugs = [...parsed.ejes.map((e) => e.slug), ...parsed.obras.map((o) => o.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('verifica el perímetro distrital de La Perla, los 4 sectores y las redes sociales', () => {
    expect(LA_PERLA_DISTRICT_BOUNDARY.length).toBeGreaterThanOrEqual(8);
    expect(TERRITORIO_POINTS.length).toBe(4);
    expect(MAPA_OBRAS_PUNTOS.length).toBe(20);
    expect(portalMeta.redesSociales.facebook).toContain('facebook.com/MunicipalidaddeLaPerla');
    expect(portalMeta.redesSociales.whatsapp).toContain('wa.me');
    expect(portalMeta.redesSociales.instagram).toContain('instagram.com/munilaperla');
    expect(portalMeta.redesSociales.tiktok).toContain('tiktok.com');
    expect(portalMeta.redesSociales.youtube).toContain('youtube.com/@municipalidaddelaperla3321');
    expect(portalMeta.redesSociales.x).toContain('x.com/MuniLaPerla');
  });

  it('verifica los módulos de experiencia (Comparador Antes/Ahora, Stack Cards, Gráfico e Infografías)', () => {
    expect(MANIFESTO_TEXT.length).toBeGreaterThan(40);
    expect(COMPARADOR_OBRAS.length).toBe(3);
    expect(LEGADO_STACK_OBRAS.length).toBe(4);
    expect(Object.keys(SERVICIOS_CHART_SERIES)).toEqual(['seguridad', 'bienestar', 'espacios']);
    expect(INFOGRAFIAS_ITEMS.length).toBe(3);
  });

  it('exige doble consentimiento (Ley N° 29733) y celular peruano válido en contacto', () => {
    const valid = contactoInputSchema.safeParse({
      nombre: 'María Torres',
      telefono: '987654321',
      zona: 'Sector 1 · Costanera y Mirador',
      mensaje: 'Solicito información sobre campañas de la veterinaria municipal.',
      aceptoTerminos: true,
      aceptoPrivacidad: true
    });
    expect(valid.success).toBe(true);

    const missingPrivacy = contactoInputSchema.safeParse({
      nombre: 'María Torres',
      telefono: '987654321',
      zona: 'Sector 1 · Costanera y Mirador',
      mensaje: 'Solicito información sobre campañas.',
      aceptoTerminos: true,
      aceptoPrivacidad: false
    });
    expect(missingPrivacy.success).toBe(false);
  });

  it('sanea caracteres peligrosos contra XSS', () => {
    expect(sanitizeText('<script>alert(1)</script>')).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
  });
});
