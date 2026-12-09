import React, { useEffect, useMemo, useState } from 'react';
import { CalendarPlus, Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { cleanPendingLabel } from '../utils/assets';
import { getGuestGreeting } from '../utils/guest';

interface CountdownParts {
  status: 'upcoming' | 'today' | 'passed';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetISO: string): CountdownParts {
  const targetMs = new Date(targetISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { status: 'upcoming', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const now = Date.now();
  const diff = targetMs - now;

  if (diff <= 0) {
    // Consider within 12 hours after ceremony start as "today"
    const elapsedHours = Math.abs(diff) / (1000 * 60 * 60);
    return {
      status: elapsedHours <= 12 ? 'today' : 'passed',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { status: 'upcoming', days, hours, minutes, seconds };
}

function toGoogleCalendarTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export const CountdownCalendarSection: React.FC = () => {
  const { ceremony, couple, venue, invitation } = weddingConfig;
  const greeting = useMemo(() => getGuestGreeting(), []);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(ceremony.solarDateISO),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(ceremony.solarDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [ceremony.solarDateISO]);

  const calendarData = useMemo(() => {
    const d = new Date(ceremony.solarDateISO);
    const valid = !Number.isNaN(d.getTime());
    const safeDate = valid ? d : new Date(2027, 0, 17);

    const year = safeDate.getFullYear();
    const monthIndex = safeDate.getMonth();
    const weddingDay = safeDate.getDate();

    const firstDayOfMonth = new Date(year, monthIndex, 1);
    // Monday-first grid: Mon=0 ... Sun=6
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const cells: Array<number | null> = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) cells.push(day);
    while (cells.length % 7 !== 0) cells.push(null);

    const monthLabel = `Tháng ${monthIndex + 1}, ${year}`;

    // Google Calendar link (3-hour ceremony window)
    const endDate = new Date(safeDate.getTime() + 3 * 60 * 60 * 1000);
    const title = `Đám cưới ${cleanPendingLabel(couple.brideShort)} & ${cleanPendingLabel(
      couple.groomShort,
    )}`;
    const details = `${cleanPendingLabel(ceremony.title)} - ${cleanPendingLabel(
      ceremony.receptionTime,
    )}`;
    const location = `${cleanPendingLabel(venue.name)}, ${cleanPendingLabel(venue.address)}`;
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title,
    )}&dates=${toGoogleCalendarTimestamp(safeDate)}/${toGoogleCalendarTimestamp(
      endDate,
    )}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

    return { monthLabel, weddingDay, cells, gcalUrl };
  }, [ceremony, couple, venue]);

  const weekdays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return (
    <section id="countdown-calendar" className="px-4 py-8 sm:px-8">
      {/* Personalized / Generic Greeting */}
      <div className="mx-auto max-w-[560px] text-center">
        {greeting.isPersonalized ? (
          <div className="space-y-1">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-burgundy/80">
              {greeting.prefix}
            </p>
            <p className="font-serif text-2xl font-bold text-burgundy sm:text-3xl">
              {greeting.guestLabel}
            </p>
          </div>
        ) : (
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
            {greeting.fullText}
          </p>
        )}
        <p className="mt-2 font-lora text-sm leading-relaxed text-burgundy/80">
          {invitation.greetingSubtext}
        </p>
      </div>

      {/* Countdown */}
      <div className="mx-auto mt-7 max-w-[540px] rounded-3xl border border-burgundy/15 bg-cream-surface/65 px-4 py-7 text-center shadow-sm sm:px-8">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
          Đếm Ngược Ngày Chung Đôi
        </p>

        {countdown.status === 'upcoming' ? (
          <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
            {[
              { label: 'Ngày', value: countdown.days },
              { label: 'Giờ', value: countdown.hours },
              { label: 'Phút', value: countdown.minutes },
              { label: 'Giây', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl border border-gold/40 bg-paper py-3 shadow-sm"
              >
                <span className="font-serif text-2xl font-bold tabular-nums text-burgundy sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="mt-0.5 font-sans text-[10px] font-semibold uppercase tracking-widest text-burgundy/70">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-gold/40 bg-paper px-5 py-4 font-serif text-xl font-semibold text-burgundy">
            {countdown.status === 'today'
              ? 'Hôn lễ đang diễn ra — Hẹn gặp Quý khách!'
              : 'Hôn lễ đã diễn ra trọn vẹn — Xin chân thành cảm ơn!'}
          </div>
        )}

        {/* Monthly Calendar Grid */}
        <div className="mt-7 rounded-2xl border border-burgundy/15 bg-paper p-5 shadow-inner">
          <div className="mb-4 flex items-center justify-between border-b border-burgundy/10 pb-3">
            <span className="font-serif text-xl font-semibold text-burgundy">
              {calendarData.monthLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-burgundy/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-burgundy">
              <Heart className="h-3 w-3 fill-burgundy text-burgundy" />
              Ngày cưới
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center font-sans text-[11px] font-semibold text-burgundy/60">
            {weekdays.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1 text-center">
            {calendarData.cells.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-9" />;
              }
              const isWeddingDay = day === calendarData.weddingDay;
              return (
                <div
                  key={`day-${day}`}
                  className="relative flex h-9 items-center justify-center font-serif text-sm"
                >
                  {isWeddingDay ? (
                    <span
                      aria-label={`Ngày cưới: ngày ${day}`}
                      className="relative inline-flex h-8 w-8 items-center justify-center font-bold text-paper"
                    >
                      <Heart className="absolute inset-0 h-8 w-8 fill-burgundy text-burgundy drop-shadow-sm" />
                      <span className="relative z-10 text-xs">{day}</span>
                    </span>
                  ) : (
                    <span className="text-burgundy/85">{day}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Add to Google Calendar CTA */}
        <div className="mt-6">
          <a
            href={calendarData.gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-burgundy px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-paper shadow transition hover:bg-burgundy-deep"
          >
            <CalendarPlus className="h-4 w-4 text-gold-light" />
            <span>Thêm vào lịch</span>
          </a>
        </div>
      </div>
    </section>
  );
};
