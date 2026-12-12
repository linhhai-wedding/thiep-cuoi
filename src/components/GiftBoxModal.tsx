import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, Gift, Heart, Sparkles, X } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import type { GiftAccount } from '../types/wedding';
import { cleanPendingLabel, resolveAssetUrl } from '../utils/assets';

function getQrSrc(account: GiftAccount): string {
  if (account.qrImageUrl && account.qrImageUrl.trim()) {
    return resolveAssetUrl(account.qrImageUrl.trim());
  }
  const holder = cleanPendingLabel(account.name);
  return `https://img.vietqr.io/image/${encodeURIComponent(account.bankId)}-${encodeURIComponent(
    account.accountNumber,
  )}-compact2.png?accountName=${encodeURIComponent(holder)}`;
}

export const GiftBoxModal: React.FC = () => {
  const { gifts } = weddingConfig;
  const [isOpen, setIsOpen] = useState(false);
  const [copiedAcc, setCopiedAcc] = useState<string | null>(null);
  const [failedQrMap, setFailedQrMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  if (!gifts.enabled || gifts.accounts.length === 0) return null;

  const handleCopy = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAcc(accountNumber);
      window.setTimeout(() => setCopiedAcc((cur) => (cur === accountNumber ? null : cur)), 2200);
    } catch {
      // Fallback for older mobile webviews
      const input = document.createElement('input');
      input.value = accountNumber;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedAcc(accountNumber);
      window.setTimeout(() => setCopiedAcc((cur) => (cur === accountNumber ? null : cur)), 2200);
    }
  };

  const handleSaveQr = async (account: GiftAccount) => {
    const url = getQrSrc(account);

    try {
      const response = await fetch(url, { mode: 'cors' });
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const ext = blob.type.includes('svg') ? 'svg' : 'png';
      const filename = `vietqr-${account.bankId}-${account.accountNumber}.${ext}`;
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Fallback if external VietQR host blocks CORS fetch
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="gift-box" className="px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-[580px] rounded-3xl border border-burgundy/15 bg-cream-surface/65 px-5 py-9 text-center shadow-sm sm:px-8">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
          Gửi Trao Yêu Thương
        </p>
        <h2 className="mt-1 font-display text-3xl text-burgundy sm:text-4xl">{gifts.title}</h2>
        <p className="mx-auto mt-2.5 max-w-[440px] font-lora text-xs leading-relaxed text-burgundy/80 sm:text-sm">
          {gifts.subtitle}
        </p>

        {/* Two Tilted Red Envelopes Trigger */}
        <div className="mt-7 flex items-center justify-center gap-5 sm:gap-8">
          {gifts.accounts.slice(0, 2).map((acc, idx) => (
            <button
              key={`${acc.role}-${idx}`}
              type="button"
              onClick={() => setIsOpen(true)}
              className={`group relative flex h-36 w-28 flex-col items-center justify-between rounded-2xl border border-gold/60 bg-gradient-to-b from-[#6e151f] to-burgundy-deep p-3 text-paper shadow-envelope transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:h-40 sm:w-32 ${
                idx === 0 ? '-rotate-3 hover:rotate-0' : 'rotate-3 hover:rotate-0'
              }`}
            >
              <Sparkles className="h-4 w-4 self-end text-gold-light opacity-80 transition group-hover:scale-110" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 bg-burgundy shadow-inner">
                <Heart className="h-5 w-5 fill-gold-light text-gold-light" />
              </div>
              <div className="space-y-0.5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-gold-light">
                  {idx === 0 ? 'Nhà Gái' : 'Nhà Trai'}
                </p>
                <p className="font-sans text-[10px] text-paper/85">Nhấn Để Mở</p>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/65 bg-burgundy px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-paper shadow transition hover:bg-burgundy-deep"
        >
          <Gift className="h-4 w-4 text-gold-light" />
          <span>Mở hộp quà mừng</span>
        </button>
      </div>

      {/* VietQR Gift Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Thông tin mừng cưới VietQR"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-canvas relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/60 p-5 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng hộp quà"
              className="absolute right-4 top-4 rounded-full border border-burgundy/20 bg-paper p-2 text-burgundy transition hover:bg-burgundy hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center">
              <h3 className="font-display text-2xl text-burgundy sm:text-3xl">{gifts.title}</h3>
              <p className="mt-1 font-lora text-xs italic text-burgundy/75">
                Quét mã VietQR hoặc sao chép số tài khoản bên dưới
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {gifts.accounts.map((acc, idx) => {
                const qrSrc = getQrSrc(acc);
                const key = `${acc.bankId}-${acc.accountNumber}-${idx}`;
                const qrFailed = failedQrMap[key];
                const isCopied = copiedAcc === acc.accountNumber;

                return (
                  <div
                    key={key}
                    className="flex flex-col items-center rounded-2xl border border-burgundy/20 bg-white/85 p-4 text-center shadow-sm"
                  >
                    <span className="rounded-full bg-burgundy/10 px-3 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-burgundy">
                      {acc.role}
                    </span>

                    <div className="mt-3 flex h-48 w-48 items-center justify-center overflow-hidden rounded-xl border border-gold/40 bg-paper p-2">
                      {!qrFailed ? (
                        <img
                          src={qrSrc}
                          alt={`Mã VietQR ${acc.role}`}
                          onError={() =>
                            setFailedQrMap((prev) => ({ ...prev, [key]: true }))
                          }
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="px-3 text-center font-sans text-xs text-burgundy/70">
                          Không tải được mã QR mẫu. Hãy kiểm tra `bankId` &amp; `accountNumber`
                          trong `wedding.ts`.
                        </div>
                      )}
                    </div>

                    <p className="mt-3 font-serif text-base font-bold text-burgundy">
                      {acc.name}
                    </p>
                    <p className="font-sans text-xs font-medium text-burgundy/80">
                      {acc.bankName}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold tracking-wider text-burgundy-deep">
                      {acc.accountNumber}
                    </p>

                    <div className="mt-4 flex w-full gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.accountNumber)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-burgundy/25 bg-cream-surface px-3 py-2 font-sans text-[11px] font-semibold text-burgundy transition hover:bg-burgundy hover:text-paper"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Sao chép STK</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSaveQr(acc)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-burgundy px-3 py-2 font-sans text-[11px] font-semibold text-paper transition hover:bg-burgundy-deep"
                      >
                        <Download className="h-3.5 w-3.5 text-gold-light" />
                        <span>Lưu QR</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
