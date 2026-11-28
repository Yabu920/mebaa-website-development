export function galleryImageCount(images: readonly unknown[] | undefined) {
  return Math.max(images?.length ?? 0, 1)
}

export function nextGalleryIndex(current: number, direction: number, imageCount: number) {
  if (imageCount <= 1) return 0
  return (current + direction + imageCount) % imageCount
}

export function galleryKeyboardAction(key: string) {
  if (key === 'Escape') return 'close'
  if (key === 'ArrowLeft') return 'previous'
  if (key === 'ArrowRight') return 'next'
  return null
}

export function focusTrapTarget(currentIndex: number, shiftKey: boolean, focusableCount: number) {
  if (focusableCount < 1) return null
  if (shiftKey && (currentIndex <= 0 || currentIndex >= focusableCount)) return focusableCount - 1
  if (!shiftKey && (currentIndex < 0 || currentIndex >= focusableCount - 1)) return 0
  return null
}
