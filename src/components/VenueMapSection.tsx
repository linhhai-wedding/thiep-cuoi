import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const VenueMapSection: React.FC = () => {
  const { venue } = weddingConfig;

  const hasCoords =
    typeof venue.lat === 'number' &&
    typeof venue.lng === 'number' &&
    !Number.isNaN(venue.lat) &&
    !Number.isNaN(venue.lng);

  // Standard Google Maps embed by coordinates — avoids Google Places API key PERMISSION_DENIED errors
  const embedSrc = hasCoords
    ? `https://maps.google.com/maps?q=${venue.lat},${venue.lng}&z=15&output=embed`
    : '';

  return (
    <section id="venue" className="px-4 py-8 sm:px-8">
      <div className="text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
          Địa Điểm Tổ Chức
        </p>
        <h2 className="mt-1 font-display text-3xl text-burgundy sm:text-4xl">
          Tiệc Cưới &amp; Chỉ Đường
        </h2>
      </div>

      <div className="mx-auto mt-6 max-w-[600px] overflow-hidden rounded-3xl border border-burgundy/20 bg-paper shadow-md">
        {/* Venue Info Header */}
        <div className="border-b border-burgundy/10 bg-cream-surface/65 px-5 py-6 text-center sm:px-8">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-burgundy text-gold-light shadow">
            <MapPin className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-xl font-bold text-burgundy sm:text-2xl">
            {venue.name}
          </h3>
          <p className="mt-1.5 font-sans text-xs leading-relaxed text-burgundy/80 sm:text-sm">
            {venue.address}
          </p>
          {venue.note && (
            <p className="mt-1.5 font-lora text-xs italic text-gold-dark">{venue.note}</p>
          )}
        </div>

        {/* Map Embed */}
        {embedSrc ? (
          <div className="relative aspect-[16/10] w-full bg-cream-surface">
            <iframe
              title={`Bản đồ đến ${venue.name}`}
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-cream-surface px-6 text-center font-sans text-xs text-burgundy/70">
            [PENDING] Chưa cấu hình tọa độ bản đồ trong src/config/wedding.ts
          </div>
        )}

        {/* Directions Button */}
        <div className="flex justify-center bg-paper px-5 py-5">
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-burgundy px-7 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-paper shadow transition hover:bg-burgundy-deep"
          >
            <Navigation className="h-4 w-4 text-gold-light" />
            <span>Chỉ đường Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
};
