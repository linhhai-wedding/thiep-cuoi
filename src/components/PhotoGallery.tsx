import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { resolveAssetUrl } from '../utils/assets';
import { PhotoLightbox } from './PhotoLightbox';

export const PhotoGallery: React.FC = () => {
  const photos = weddingConfig.media.galleryPhotos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = photos.length;

  useEffect(() => {
    if (total <= 1 || isPaused || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [total, isPaused, lightboxIndex]);

  if (total === 0) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const getCircularOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 40) goPrev();
    else if (delta < -40) goNext();
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="px-4 py-8 sm:px-8">
      <div className="text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
          Khoảnh Khắc Hạnh Phúc
        </p>
        <h2 className="mt-1 font-display text-3xl text-burgundy sm:text-4xl">
          Album Ảnh Cưới
        </h2>
        <p className="mt-1.5 font-lora text-xs italic text-burgundy/75">
          Chạm vào ảnh để phóng to và xem toàn bộ bộ ảnh
        </p>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative mx-auto mt-7 h-[370px] w-full max-w-[680px] select-none overflow-hidden sm:h-[430px]"
        style={{ perspective: '1100px' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {photos.map((photo, idx) => {
          const offset = getCircularOffset(idx);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2;

          if (!isVisible) return null;

          const isActive = offset === 0;
          const translateX = offset * 125;
          const scale = isActive ? 1 : absOffset === 1 ? 0.83 : 0.68;
          const rotateY = offset * -18;
          const opacity = isActive ? 1 : absOffset === 1 ? 0.78 : 0.4;
          const zIndex = 30 - absOffset * 10;

          return (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => {
                if (isActive) {
                  setLightboxIndex(idx);
                } else {
                  setActiveIndex(idx);
                }
              }}
              aria-label={isActive ? `Phóng to ${photo.alt}` : `Chuyển tới ${photo.alt}`}
              className="group absolute left-1/2 top-1/2 w-[235px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-paper bg-paper p-1.5 shadow-polaroid transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:w-[270px]"
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                zIndex,
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-cream-surface">
                <img
                  src={resolveAssetUrl(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                {isActive && (
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-burgundy/85 px-2.5 py-1 text-[10px] font-medium text-paper opacity-90 shadow">
                    <Expand className="h-3 w-3" />
                    <span>Xem</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Carousel Controls & Counter */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Ảnh trước"
          className="rounded-full border border-burgundy/25 bg-paper p-2 text-burgundy shadow-sm transition hover:bg-burgundy hover:text-paper"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="min-w-[64px] text-center font-serif text-sm font-semibold tracking-widest text-burgundy">
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={goNext}
          aria-label="Ảnh tiếp theo"
          className="rounded-full border border-burgundy/25 bg-paper p-2 text-burgundy shadow-sm transition hover:bg-burgundy hover:text-paper"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <PhotoLightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
