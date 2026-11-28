const LUMI_STORAGE_KEY = 'misi5_lumi_home_url_v1';
const LUMI_SESSION_KEY = 'misi5_lumi_session_home_v1';

/**
 * Memvalidasi URL agar hanya mengizinkan protokol http: atau https:.
 */
export function sanitizeHttpUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Mengambil URL Beranda Lumi dari query parameter (?home=, ?lumi=, ?beranda=, ?returnUrl=),
 * sessionStorage, localStorage, atau document.referrer yang berbeda dari halaman ini.
 */
export function resolveLumiHomeUrl(options?: {
  search?: string;
  referrer?: string;
  currentOrigin?: string;
}): string | null {
  const search =
    options?.search ?? (typeof window !== 'undefined' ? window.location.search : '');
  const params = new URLSearchParams(search);
  const paramCandidate =
    params.get('home') ??
    params.get('lumi') ??
    params.get('beranda') ??
    params.get('returnUrl');

  const validParam = sanitizeHttpUrl(paramCandidate);
  if (validParam) {
    try {
      sessionStorage.setItem(LUMI_SESSION_KEY, validParam);
    } catch {
      // Abaikan jika storage diblokir
    }
    return validParam;
  }

  try {
    const fromSession = sanitizeHttpUrl(sessionStorage.getItem(LUMI_SESSION_KEY));
    if (fromSession) return fromSession;
  } catch {
    // Abaikan
  }

  try {
    const fromLocal = sanitizeHttpUrl(localStorage.getItem(LUMI_STORAGE_KEY));
    if (fromLocal) return fromLocal;
  } catch {
    // Abaikan
  }

  const referrer =
    options?.referrer ?? (typeof document !== 'undefined' ? document.referrer : '');
  const validReferrer = sanitizeHttpUrl(referrer);
  const currentOrigin =
    options?.currentOrigin ??
    (typeof window !== 'undefined' ? window.location.origin : '');
  if (validReferrer) {
    try {
      const refOrigin = new URL(validReferrer).origin;
      if (!currentOrigin || refOrigin !== currentOrigin) {
        return validReferrer;
      }
    } catch {
      // Abaikan
    }
  }

  return null;
}

export function saveLumiHomeUrl(raw: string): string | null {
  const valid = sanitizeHttpUrl(raw);
  if (!valid) return null;
  try {
    localStorage.setItem(LUMI_STORAGE_KEY, valid);
    sessionStorage.setItem(LUMI_SESSION_KEY, valid);
  } catch {
    // Abaikan jika storage diblokir
  }
  return valid;
}

export function clearLumiHomeUrl(): void {
  try {
    localStorage.removeItem(LUMI_STORAGE_KEY);
    sessionStorage.removeItem(LUMI_SESSION_KEY);
  } catch {
    // Abaikan
  }
}

export function navigateToLumiHome(url: string): void {
  try {
    if (window.top && window.top !== window.self) {
      window.top.location.href = url;
      return;
    }
  } catch {
    // Cross-origin iframe: fallback ke window.location atau postMessage
  }
  try {
    window.parent?.postMessage({ type: 'lumi-go-home', url }, '*');
  } catch {
    // Abaikan
  }
  window.location.assign(url);
}
