import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../types/wedding';
import { resolveAssetUrl } from '../utils/assets';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const currentPhoto = photos[activeIndex];
  const prevIndex = (activeIndex - 1 + photos.length) % photos.length;
  const nextIndex = (activeIndex + 1) % photos.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Xem ảnh cưới kích thước lớn"
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/90 px-4 py-5 backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div
        className="flex w-full max-w-4xl items-center justify-between text-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-sans text-xs font-medium tracking-[0.2em] text-paper/80">
          {activeIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng xem ảnh"
          className="rounded-full border border-paper/25 bg-white/10 p-2 text-paper transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Photo + Controls */}
      <div
        className="relative flex w-full max-w-4xl flex-1 items-center justify-center py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex(prevIndex)}
          aria-label="Ảnh trước"
          className="absolute left-0 z-10 rounded-full border border-paper/25 bg-black/50 p-2.5 text-paper transition hover:bg-burgundy sm:left-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex max-h-[70vh] flex-col items-center">
          <img
            src={resolveAssetUrl(currentPhoto.src)}
            alt={currentPhoto.alt}
            className="max-h-[64vh] w-auto rounded-lg border border-gold/40 object-contain shadow-2xl"
          />
          {currentPhoto.caption && (
            <p className="mt-3 text-center font-lora text-sm italic text-paper/90">
              {currentPhoto.caption}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex(nextIndex)}
          aria-label="Ảnh tiếp theo"
          className="absolute right-0 z-10 rounded-full border border-paper/25 bg-black/50 p-2.5 text-paper transition hover:bg-burgundy sm:right-2"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div
        className="flex max-w-full gap-2 overflow-x-auto px-2 py-1"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.map((photo, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`Chọn ảnh ${idx + 1}`}
              className={`h-14 w-11 shrink-0 overflow-hidden rounded border-2 transition ${
                active
                  ? 'scale-105 border-gold opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-85'
              }`}
            >
              <img
                src={resolveAssetUrl(photo.src)}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
