import { useState } from 'react';
import { TERRITORIO_POINTS, TERRITORIO_SEASONS } from '@rodolfo-laperla/shared';

export function useTerritorio() {
  const [selectedSeason, setSelectedSeason] = useState('2026');
  const [selectedPointId, setSelectedPointId] = useState('costanera');

  const activePoint =
    TERRITORIO_POINTS.find((point) => point.id === selectedPointId) || TERRITORIO_POINTS[0];
  const activeDetail = activePoint.seasons[selectedSeason] || activePoint.seasons['2026'];

  return {
    seasons: TERRITORIO_SEASONS,
    points: TERRITORIO_POINTS,
    selectedSeason,
    setSelectedSeason,
    selectedPointId,
    setSelectedPointId,
    activePoint,
    activeDetail
  };
}
