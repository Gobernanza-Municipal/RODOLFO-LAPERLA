import { z } from 'zod';

export const ejeSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  resumen: z.string().min(10),
  indicador: z.string().min(2)
});

export const obraSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  categoria: z.string().min(3),
  anio: z.string().min(4),
  descripcion: z.string().min(10),
  imagen: z.string().startsWith('/img/'),
  lat: z.number(),
  lng: z.number()
});

export const portalCollectionSchema = z.object({
  ejes: z.array(ejeSchema).min(1),
  obras: z.array(obraSchema).min(1)
});
