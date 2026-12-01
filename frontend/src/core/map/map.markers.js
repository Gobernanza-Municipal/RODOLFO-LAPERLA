import L from 'leaflet';

export function syncMarkers(instance, markers, selectedId, onSelect, isDrawingRef) {
  if (!instance?.map || !instance.markersGroup) return;
  const { map, markersGroup, markerMap } = instance;
  markersGroup.clearLayers();
  markerMap.clear();

  const pane = map.getPane('markerPane');
  if (pane) pane.style.pointerEvents = isDrawingRef?.current ? 'none' : '';

  markers.forEach((item) => {
    const coords = Array.isArray(item.coords) ? item.coords : [item.lat, item.lng];
    const title = item.badgeText || item.label || item.name;
    const sub = item.sector || '';
    const activeCls = item.id === selectedId ? ' is-active' : '';
    const html = `<button type="button" class="pin3d${activeCls}" style="--c:${item.color || '#F5B800'}" aria-label="${item.label || item.name}"><span class="pin3d-card"><span class="pin3d-text"><span class="pin3d-label">${title}</span>${sub ? `<span class="pin3d-sub">${sub}</span>` : ''}</span></span><span class="pin3d-stem"></span><span class="pin3d-dot"></span></button>`;

    const icon = L.divIcon({ className: 'leaflet-pin3d-wrapper', html, iconSize: [0, 0], iconAnchor: [0, 0] });
    const marker = L.marker(coords, { icon }).addTo(markersGroup);
    marker.on('click', (e) => {
      if (isDrawingRef?.current) return;
      L.DomEvent.stopPropagation(e);
      onSelect?.(item.id);
    });
    markerMap.set(item.id, marker);
  });
}

export function syncDrawnLayers(instance, drawnPoints = [], liveCoord = null, isDrawing = false) {
  if (!instance?.drawnGroup) return;
  const { drawnGroup } = instance;
  drawnGroup.clearLayers();

  if (drawnPoints.length >= 3) {
    L.polygon(drawnPoints, {
      color: '#22D3EE',
      weight: 2,
      fillColor: '#22D3EE',
      fillOpacity: 0.18,
      interactive: false
    }).addTo(drawnGroup);
  }
  if (drawnPoints.length >= 2) {
    L.polyline(drawnPoints, { color: '#04213C', weight: 7, opacity: 0.55, interactive: false }).addTo(drawnGroup);
    L.polyline(drawnPoints, { color: '#22D3EE', weight: 3.5, opacity: 1, interactive: false }).addTo(drawnGroup);
  }
  if (isDrawing && drawnPoints.length >= 1 && liveCoord) {
    L.polyline([drawnPoints[drawnPoints.length - 1], liveCoord], {
      color: '#F5B800',
      weight: 2.5,
      dashArray: '6, 6',
      opacity: 0.95,
      interactive: false
    }).addTo(drawnGroup);
  }
  drawnPoints.forEach((pt, idx) => {
    const cm = L.circleMarker(pt, {
      radius: 7,
      color: '#04213C',
      weight: 2.5,
      fillColor: '#F5B800',
      fillOpacity: 1,
      interactive: false
    }).addTo(drawnGroup);
    cm.bindTooltip(String(idx + 1), { permanent: true, direction: 'top', offset: [0, -6], className: 'drawn-pt-tooltip' });
  });
}
