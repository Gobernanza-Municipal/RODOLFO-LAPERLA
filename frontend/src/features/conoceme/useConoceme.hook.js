import { useState } from 'react';
import { useDialogModal } from '../../core/hooks/useDialogModal.hook.js';

export function useConoceme() {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const dialogRef = useDialogModal(isStoryOpen, () => setIsStoryOpen(false));

  return {
    dialogRef,
    isStoryOpen,
    openStory: () => setIsStoryOpen(true),
    closeStory: () => setIsStoryOpen(false)
  };
}
