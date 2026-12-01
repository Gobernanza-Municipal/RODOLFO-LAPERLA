import { portalMeta, cifrasGestion, ejesGestion, obrasEmblematicas, reconocimientosGestion, galeriaDistrital, mediosOficiales } from '@rodolfo-laperla/shared';

export function getPortalData() {
  return {
    meta: portalMeta,
    cifras: cifrasGestion,
    ejes: ejesGestion,
    obras: obrasEmblematicas,
    reconocimientos: reconocimientosGestion,
    galeria: galeriaDistrital,
    medios: mediosOficiales
  };
}
