import { useMemo, useState } from 'react';
import { GALERIA_ALBUMS, GALERIA_PHOTOS } from '@rodolfo-laperla/shared';
import { useDialogModal } from '../../core/hooks/useDialogModal.hook.js';

export function useGaleria() {
  const [activeAlbum, setActiveAlbum] = useState('Todos');
  const [showAlbums, setShowAlbums] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (activeAlbum === 'Todos') return GALERIA_PHOTOS;
    return GALERIA_PHOTOS.filter((p) => p.album === activeAlbum);
  }, [activeAlbum]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredPhotos.length - 1));
  const currentPhoto = filteredPhotos[safeIndex] || GALERIA_PHOTOS[0];
  const dialogRef = useDialogModal(Boolean(lightboxPhoto), () => setLightboxPhoto(null));

  const goPrev = () => setActiveIndex((prev) => (prev <= 0 ? filteredPhotos.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev >= filteredPhotos.length - 1 ? 0 : prev + 1));
  const selectAlbum = (album) => { setActiveAlbum(album); setActiveIndex(0); };

  return {
    albums: GALERIA_ALBUMS,
    activeAlbum,
    selectAlbum,
    showAlbums,
    setShowAlbums,
    photos: filteredPhotos,
    activeIndex: safeIndex,
    setActiveIndex,
    currentPhoto,
    goPrev,
    goNext,
    dialogRef,
    lightboxPhoto,
    openLightbox: (photo) => setLightboxPhoto(photo),
    closeLightbox: () => setLightboxPhoto(null)
  };
}
