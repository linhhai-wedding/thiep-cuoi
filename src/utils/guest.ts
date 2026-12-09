import { weddingConfig } from '../config/wedding';

export interface GuestGreeting {
  isPersonalized: boolean;
  prefix: string;
  guestLabel: string;
  fullText: string;
}

const MAX_PARAM_LENGTH = 60;

function sanitizeParam(raw: string | null): string {
  if (!raw) return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_PARAM_LENGTH);
}

/**
 * Reads guest title/role and name from URL query parameters:
 * - Title/salutation: `title`, `chucdanh`, `danhxung`, `role`
 * - Guest name: `name`, `ten`, `guest`, `k`
 *
 * Examples:
 * - `?title=Anh&name=Minh%20Tuấn` -> "TRÂN TRỌNG KÍNH MỜI:" / "Anh Minh Tuấn"
 * - `?chucdanh=Gia%20đình&ten=Chú%20Hải` -> "Gia đình Chú Hải"
 * - `?k=Bạn%20Lan` -> "Bạn Lan"
 * - No params -> falls back to `weddingConfig.invitation.genericGreeting`
 */
export function getGuestGreeting(search?: string): GuestGreeting {
  const query =
    search !== undefined
      ? search
      : typeof window !== 'undefined'
        ? window.location.search
        : '';

  const params = new URLSearchParams(query);

  const title = sanitizeParam(
    params.get('title') ??
      params.get('chucdanh') ??
      params.get('danhxung') ??
      params.get('role'),
  );

  const name = sanitizeParam(
    params.get('name') ??
      params.get('ten') ??
      params.get('guest') ??
      params.get('k'),
  );

  const combined = [title, name].filter(Boolean).join(' ').trim();

  if (!combined) {
    return {
      isPersonalized: false,
      prefix: 'TRÂN TRỌNG KÍNH MỜI:',
      guestLabel: 'Quý khách',
      fullText: weddingConfig.invitation.genericGreeting,
    };
  }

  return {
    isPersonalized: true,
    prefix: 'TRÂN TRỌNG KÍNH MỜI:',
    guestLabel: combined,
    fullText: `TRÂN TRỌNG KÍNH MỜI: ${combined}`,
  };
}
