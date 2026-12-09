import React, { useEffect, useState } from 'react';
import { CheckCircle2, HeartHandshake, Loader2, Send, Sparkles } from 'lucide-react';
import {
  fetchWishes,
  getRemainingCooldownSeconds,
  submitWish,
  type GuestbookProvider,
  type GuestWish,
} from '../lib/guestbook';
import { FloralCornerSpray } from './FloralDecoration';

const WISH_PRESETS = [
  'Chúc hai bạn trăm năm hạnh phúc, bạc đầu giai lão!',
  'Chúc cô dâu chú rể mãi yêu thương, đồng hành trọn đời bên nhau.',
  'Chúc mừng hạnh phúc! Sớm đón thêm thành viên mới thật đáng yêu nhé.',
  'Hôn nhân viên mãn, gia đình luôn ngập tràn tiếng cười và bình an!',
];

function formatWishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export const GuestbookSection: React.FC = () => {
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [provider, setProvider] = useState<GuestbookProvider>('demo');
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [cooldownSec, setCooldownSec] = useState(() => getRemainingCooldownSeconds());

  useEffect(() => {
    let active = true;
    fetchWishes()
      .then((res) => {
        if (!active) return;
        setWishes(res.wishes);
        setProvider(res.provider);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setListError(err instanceof Error ? err.message : 'Không thể tải lời chúc.');
      })
      .finally(() => {
        if (active) setLoadingList(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSec(getRemainingCooldownSeconds());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSec]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);
    setSubmitting(true);

    try {
      const created = await submitWish(name, message, honeypot);
      setWishes((prev) => [created, ...prev]);
      setName('');
      setMessage('');
      setSubmitSuccess(true);
      setCooldownSec(getRemainingCooldownSeconds());
      window.setTimeout(() => setSubmitSuccess(false), 4000);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Không thể gửi lời chúc.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="px-4 py-8 sm:px-8">
      <div className="text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
          Gửi Lời Chúc Mừng
        </p>
        <h2 className="mt-1 font-display text-3xl text-burgundy sm:text-4xl">
          Sổ Lưu Bút
        </h2>
        <p className="mt-1.5 font-lora text-xs italic text-burgundy/75">
          Những lời chúc của Quý khách là kỷ niệm vô giá với chúng tôi
        </p>
      </div>

      {/* Paper-note Form Card */}
      <div className="papernote-background relative mx-auto mt-6 max-w-[600px] overflow-hidden rounded-3xl border border-burgundy/20 p-5 shadow-md sm:p-8">
        <FloralCornerSpray
          variant="top-right"
          className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 opacity-45"
        />

        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          {/* Honeypot field hidden from human users */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="guest-website">Website</label>
            <input
              id="guest-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="guest-name"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-burgundy"
            >
              Tên của bạn <span className="text-red-700">*</span>
            </label>
            <input
              id="guest-name"
              type="text"
              required
              maxLength={60}
              placeholder="Nhập tên của bạn hoặc gia đình..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-burgundy/25 bg-white/85 px-4 py-2.5 font-sans text-sm text-burgundy placeholder:text-burgundy/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="guest-message"
                className="font-sans text-xs font-semibold uppercase tracking-wider text-burgundy"
              >
                Lời chúc <span className="text-red-700">*</span>
              </label>
              <span className="font-sans text-[11px] text-burgundy/55">
                {message.length}/500
              </span>
            </div>

            <textarea
              id="guest-message"
              required
              rows={3}
              maxLength={500}
              placeholder="Viết vài lời chúc tốt đẹp gửi tới Cô Dâu & Chú Rể..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-y rounded-xl border border-burgundy/25 bg-white/85 px-4 py-2.5 font-lora text-sm text-burgundy placeholder:font-sans placeholder:text-burgundy/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-gold/40"
            />

            {/* Quick-wish suggestion chips */}
            <div className="mt-2.5">
              <p className="mb-1.5 flex items-center gap-1 font-sans text-[11px] font-medium text-burgundy/70">
                <Sparkles className="h-3 w-3 text-gold-dark" />
                <span>Gợi ý lời chúc nhanh:</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {WISH_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessage(preset)}
                    className="rounded-full border border-burgundy/20 bg-paper/90 px-3 py-1 text-left font-sans text-[11px] text-burgundy/85 transition hover:border-burgundy hover:bg-burgundy hover:text-paper"
                  >
                    {preset.length > 38 ? `${preset.slice(0, 38)}…` : preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {submitError && (
            <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 font-sans text-xs text-red-800">
              {submitError}
            </p>
          )}

          {submitSuccess && (
            <p className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 font-sans text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Cảm ơn bạn đã gửi lời chúc tới chúng mình!</span>
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || cooldownSec > 0}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-burgundy px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-paper shadow transition hover:bg-burgundy-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Đang gửi...</span>
              </>
            ) : cooldownSec > 0 ? (
              <span>Vui lòng đợi {cooldownSec}s</span>
            ) : (
              <>
                <Send className="h-4 w-4 text-gold-light" />
                <span>Gửi lời chúc</span>
              </>
            )}
          </button>
        </form>

        {provider === 'demo' && (
          <p className="mt-3 text-center font-sans text-[11px] text-burgundy/60">
            Chế độ xem trước (lưu tạm trên trình duyệt). Cấu hình Supabase trong `.env` để lưu trữ
            trực tuyến cho tất cả khách mời.
          </p>
        )}
      </div>

      {/* Wishes Feed */}
      <div className="mx-auto mt-6 max-w-[600px]">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="flex items-center gap-1.5 font-serif text-base font-semibold text-burgundy">
            <HeartHandshake className="h-4 w-4 text-gold-dark" />
            <span>Lời chúc đã gửi ({wishes.length})</span>
          </span>
        </div>

        {loadingList ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-burgundy/10 bg-paper/70 py-8 font-sans text-xs text-burgundy/70">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Đang tải lời chúc...</span>
          </div>
        ) : listError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50/80 px-4 py-5 text-center font-sans text-xs text-red-800">
            {listError}
          </div>
        ) : wishes.length === 0 ? (
          <div className="rounded-2xl border border-burgundy/10 bg-paper/70 px-4 py-8 text-center font-lora text-sm italic text-burgundy/65">
            Hãy là người đầu tiên gửi lời chúc tốt đẹp đến đôi uyên ương!
          </div>
        ) : (
          <div className="max-h-[400px] space-y-3 overflow-y-auto pr-1">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className="rounded-2xl border border-burgundy/15 bg-white/80 px-4 py-3.5 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-base font-bold text-burgundy">
                    {wish.guest_name}
                  </h3>
                  <time
                    dateTime={wish.created_at}
                    className="font-sans text-[10px] text-burgundy/55"
                  >
                    {formatWishDate(wish.created_at)}
                  </time>
                </div>
                <p className="mt-1.5 whitespace-pre-line font-lora text-sm leading-relaxed text-burgundy/85">
                  {wish.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
