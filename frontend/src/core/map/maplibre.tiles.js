function createRasterStyle(tiles, attribution) {
  return {
    version: 8,
    sources: { basemap: { type: 'raster', tiles, tileSize: 256, attribution } },
    layers: [{ id: 'basemap-layer', type: 'raster', source: 'basemap' }]
  };
}

export function getMapStyle(layerMode = 'roads', useFallback = false) {
  if (layerMode === 'hybrid') {
    if (useFallback) {
      return createRasterStyle(
        ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        '© Esri World Imagery · La Perla, Callao'
      );
    }
    return createRasterStyle(
      [0, 1, 2, 3].map((s) => `https://mt${s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}`),
      '© Google Maps · La Perla, Callao'
    );
  }
  if (useFallback) {
    return createRasterStyle(['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], '© OpenStreetMap · La Perla, Callao');
  }
  return createRasterStyle(
    [0, 1, 2, 3].map((s) => `https://mt${s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}`),
    '© Google Maps · La Perla, Callao'
  );
}
