import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface GuestWish {
  id: string;
  guest_name: string;
  message: string;
  created_at: string;
}

export type GuestbookProvider = 'supabase' | 'sheets' | 'demo';

const DEMO_STORAGE_KEY = 'wedding_guestbook_demo_wishes_v1';
const COOLDOWN_STORAGE_KEY = 'wedding_guestbook_last_submit_at';
export const SUBMIT_COOLDOWN_MS = 30_000;

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';
const providerOverride =
  (import.meta.env.VITE_GUESTBOOK_PROVIDER as string | undefined)?.trim() ?? '';
const appsScriptUrl =
  (import.meta.env.VITE_APPS_SCRIPT_URL as string | undefined)?.trim() ?? '';

let supabaseClient: SupabaseClient | null = null;

export function getActiveProvider(): GuestbookProvider {
  if (providerOverride === 'sheets' && appsScriptUrl) return 'sheets';
  if (supabaseUrl && supabaseAnonKey) return 'supabase';
  if (appsScriptUrl) return 'sheets';
  return 'demo';
}

function getSupabase(): SupabaseClient {
  if (!supabaseClient) {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseClient;
}

const DEFAULT_DEMO_WISHES: GuestWish[] = [
  {
    id: 'demo-1',
    guest_name: 'Gia đình Minh Tuấn',
    message:
      'Chúc hai bạn trăm năm hạnh phúc, sớm đón tin vui và mãi giữ được nụ cười rạng rỡ như hôm nay!',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'demo-2',
    guest_name: 'Hội bạn thân Đại học',
    message:
      'Cuối cùng ngày này cũng tới! Chúc cô dâu chú rể có một hành trình hôn nhân thật ngọt ngào và viên mãn.',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

function readDemoWishes(): GuestWish[] {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(DEFAULT_DEMO_WISHES));
      return DEFAULT_DEMO_WISHES;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return DEFAULT_DEMO_WISHES;
    return parsed as GuestWish[];
  } catch {
    return DEFAULT_DEMO_WISHES;
  }
}

function writeDemoWishes(wishes: GuestWish[]): void {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota issues in private browsing
  }
}

export function validateWishInput(
  rawName: string,
  rawMessage: string,
  honeypot = '',
): { valid: true; name: string; message: string } | { valid: false; error: string } {
  if (honeypot.trim().length > 0) {
    return { valid: false, error: 'Yêu cầu không hợp lệ.' };
  }

  const name = rawName.trim();
  const message = rawMessage.trim();

  if (name.length < 1 || name.length > 60) {
    return { valid: false, error: 'Vui lòng nhập tên từ 1 đến 60 ký tự.' };
  }
  if (message.length < 2 || message.length > 500) {
    return { valid: false, error: 'Vui lòng nhập lời chúc từ 2 đến 500 ký tự.' };
  }

  return { valid: true, name, message };
}

export function getRemainingCooldownSeconds(): number {
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const lastTs = Number(raw);
    if (Number.isNaN(lastTs)) return 0;
    const remaining = SUBMIT_COOLDOWN_MS - (Date.now() - lastTs);
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
  } catch {
    return 0;
  }
}

function markSubmittedNow(): void {
  try {
    localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage failures
  }
}

export async function fetchWishes(limit = 50): Promise<{
  wishes: GuestWish[];
  provider: GuestbookProvider;
}> {
  const provider = getActiveProvider();

  if (provider === 'supabase') {
    const { data, error } = await getSupabase()
      .from('wishes')
      .select('id, guest_name, message, created_at')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw new Error('Không thể tải sổ lưu bút từ máy chủ.');
    }
    return { wishes: (data ?? []) as GuestWish[], provider };
  }

  if (provider === 'sheets') {
    const res = await fetch(appsScriptUrl, { method: 'GET' });
    if (!res.ok) {
      throw new Error('Không thể tải sổ lưu bút từ Google Sheets.');
    }
    const payload = (await res.json()) as { wishes?: GuestWish[] };
    const list = Array.isArray(payload.wishes) ? payload.wishes : [];
    return {
      wishes: list
        .slice()
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, limit),
      provider,
    };
  }

  const demoList = readDemoWishes()
    .slice()
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return { wishes: demoList, provider: 'demo' };
}

export async function submitWish(
  rawName: string,
  rawMessage: string,
  honeypot = '',
): Promise<GuestWish> {
  const validation = validateWishInput(rawName, rawMessage, honeypot);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const remaining = getRemainingCooldownSeconds();
  if (remaining > 0) {
    throw new Error(`Vui lòng đợi ${remaining} giây trước khi gửi thêm lời chúc.`);
  }

  const provider = getActiveProvider();

  if (provider === 'supabase') {
    const { data, error } = await getSupabase()
      .from('wishes')
      .insert({
        guest_name: validation.name,
        message: validation.message,
      })
      .select('id, guest_name, message, created_at')
      .single();

    if (error || !data) {
      throw new Error('Gửi lời chúc thất bại. Vui lòng thử lại sau ít phút.');
    }

    markSubmittedNow();
    return data as GuestWish;
  }

  if (provider === 'sheets') {
    const newWish: GuestWish = {
      id: `sheet-${Date.now()}`,
      guest_name: validation.name,
      message: validation.message,
      created_at: new Date().toISOString(),
    };
    const res = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(newWish),
    });
    if (!res.ok) {
      throw new Error('Gửi lời chúc thất bại. Vui lòng thử lại sau.');
    }
    markSubmittedNow();
    return newWish;
  }

  // Demo mode via localStorage
  const newWish: GuestWish = {
    id: `demo-${Date.now()}`,
    guest_name: validation.name,
    message: validation.message,
    created_at: new Date().toISOString(),
  };
  const current = readDemoWishes();
  writeDemoWishes([newWish, ...current]);
  markSubmittedNow();
  return newWish;
}
