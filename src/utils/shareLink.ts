import { DEFAULT_STORE_CONFIG } from '../data/menu';
import { isValidNiche, isValidPhotoTone } from '../data/niches';
import type { CustomThemeColors, StoreConfig } from '../types/bakery';
import {
  isValidFontKey,
  isValidPaletteKey,
  normalizeHex,
  resolveThemeColors,
} from './theme';

export const DEFAULT_PUBLIC_SITE_URL = 'https://bakemyday-3xt7.netlify.app';
const STORAGE_SITE_URL_KEY = 'bakery_caramel_site_url_v1';

export function isAiStudioHost(hostname?: string): boolean {
  if (typeof window === 'undefined' && !hostname) return false;
  const host = (hostname ?? window.location.hostname).toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('ais-dev-') ||
    host.startsWith('ais-pre-')
  );
}

export function normalizeBaseUrl(raw: string): string {
  const cleaned = raw.trim().split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (!cleaned) return DEFAULT_PUBLIC_SITE_URL;
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `https://${cleaned}`;
}

export function getPreferredShareBaseUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_PUBLIC_SITE_URL;
  if (!isAiStudioHost()) {
    return `${window.location.origin}${window.location.pathname}`.replace(
      /\/+$/,
      ''
    );
  }
  try {
    const saved = localStorage.getItem(STORAGE_SITE_URL_KEY);
    if (saved) return normalizeBaseUrl(saved);
  } catch {
    // ignore storage errors
  }
  return DEFAULT_PUBLIC_SITE_URL;
}

export function savePreferredShareBaseUrl(raw: string): string {
  const normalized = normalizeBaseUrl(raw);
  try {
    localStorage.setItem(STORAGE_SITE_URL_KEY, normalized);
  } catch {
    // ignore storage errors
  }
  return normalized;
}

const CONFIG_PARAM_KEYS = [
  'n',
  'c',
  'w',
  'd',
  'wd',
  'wh',
  'df',
  'p',
  'cc',
  'f1',
  'f2',
  'nt',
  'pt',
] as const;

export interface UrlBootState {
  isEditMode: boolean;
  hasSharedConfig: boolean;
  sharedConfig: Partial<StoreConfig>;
}

function encodeColors(colors: CustomThemeColors): string {
  const keys: (keyof CustomThemeColors)[] = [
    'canvas',
    'surface',
    'sand',
    'ink',
    'accent',
    'button',
  ];
  return keys.map((k) => colors[k].replace('#', '').toLowerCase()).join('-');
}

function decodeColors(raw: string): Partial<CustomThemeColors> | undefined {
  const parts = raw.split('-');
  if (parts.length !== 6) return undefined;
  const cleaned = parts.map((p) => `#${p.replace('#', '')}`);
  const valid = cleaned.every((h) => /^#[0-9a-fA-F]{6}$/.test(h));
  if (!valid) return undefined;
  return {
    canvas: normalizeHex(cleaned[0], DEFAULT_STORE_CONFIG.customColors.canvas),
    surface: normalizeHex(cleaned[1], DEFAULT_STORE_CONFIG.customColors.surface),
    sand: normalizeHex(cleaned[2], DEFAULT_STORE_CONFIG.customColors.sand),
    ink: normalizeHex(cleaned[3], DEFAULT_STORE_CONFIG.customColors.ink),
    accent: normalizeHex(cleaned[4], DEFAULT_STORE_CONFIG.customColors.accent),
    button: normalizeHex(cleaned[5], DEFAULT_STORE_CONFIG.customColors.button),
  };
}

export function parseUrlBootState(): UrlBootState {
  if (typeof window === 'undefined') {
    return { isEditMode: false, hasSharedConfig: false, sharedConfig: {} };
  }

  const params = new URLSearchParams(window.location.search);
  const editRaw = params.get('edit');
  const hasSharedConfig = CONFIG_PARAM_KEYS.some((key) => params.has(key));
  const host = window.location.hostname;
  const isPrivateDevHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('ais-dev-');

  const isEditMode =
    editRaw === '1' ||
    editRaw === 'true' ||
    (!hasSharedConfig && isPrivateDevHost);

  if (!hasSharedConfig) {
    return { isEditMode, hasSharedConfig: false, sharedConfig: {} };
  }

  const patch: Partial<StoreConfig> = {};

  const name = params.get('n')?.trim();
  if (name) patch.name = name;

  const city = params.get('c')?.trim();
  if (city) patch.city = city;

  const wa = params.get('w')?.trim();
  if (wa) patch.whatsappNumber = wa;

  const ig = params.get('ig')?.replace(/^@/, '').trim();
  if (ig) patch.instagramHandle = ig;

  const prep = params.get('d');
  if (prep !== null) {
    const parsedPrep = Number(prep);
    if (Number.isFinite(parsedPrep)) {
      patch.minPrepDays = Math.max(0, Math.min(10, Math.round(parsedPrep)));
    }
  }

  const wd = params.get('wd')?.trim();
  if (wd) patch.workingDays = wd;

  const wh = params.get('wh')?.trim();
  if (wh) patch.workingHours = wh;

  const df = params.get('df');
  if (df !== null) {
    const parsedFee = Number(df);
    if (Number.isFinite(parsedFee)) {
      patch.deliveryFee = Math.max(0, parsedFee);
    }
  }

  const palette = params.get('p');
  if (palette && isValidPaletteKey(palette)) {
    patch.palette = palette;
  }

  const cc = params.get('cc');
  if (cc) {
    const decoded = decodeColors(cc);
    if (decoded) {
      patch.palette = 'custom';
      patch.customColors = resolveThemeColors('custom', decoded);
    }
  } else if (patch.palette && patch.palette !== 'custom') {
    patch.customColors = resolveThemeColors(patch.palette);
  }

  const f1 = params.get('f1');
  if (f1 && isValidFontKey(f1)) patch.displayFont = f1;

  const f2 = params.get('f2');
  if (f2 && isValidFontKey(f2)) patch.bodyFont = f2;

  const nt = params.get('nt');
  if (nt && isValidNiche(nt)) patch.niche = nt;

  const pt = params.get('pt');
  if (pt && isValidPhotoTone(pt)) patch.photoTone = pt;

  return { isEditMode, hasSharedConfig: true, sharedConfig: patch };
}

/**
 * Generates a clean, read-only shareable URL for a specific client store.
 * Always uses the user's real public domain (never private AI Studio URLs),
 * only encodes values that differ from defaults, and never includes ?edit=1.
 */
export function buildClientShareUrl(
  config: StoreConfig,
  customBaseUrl?: string
): string {
  const base = customBaseUrl
    ? normalizeBaseUrl(customBaseUrl)
    : getPreferredShareBaseUrl();
  const params = new URLSearchParams();

  if (config.name.trim() && config.name.trim() !== DEFAULT_STORE_CONFIG.name) {
    params.set('n', config.name.trim());
  }
  if (config.city.trim() && config.city.trim() !== DEFAULT_STORE_CONFIG.city) {
    params.set('c', config.city.trim());
  }
  if (
    config.whatsappNumber.trim() &&
    config.whatsappNumber.trim() !== DEFAULT_STORE_CONFIG.whatsappNumber
  ) {
    params.set('w', config.whatsappNumber.trim());
  }
  const cleanIg = config.instagramHandle.replace(/^@/, '').trim();
  if (cleanIg && cleanIg !== DEFAULT_STORE_CONFIG.instagramHandle) {
    params.set('ig', cleanIg);
  }
  if (config.minPrepDays !== DEFAULT_STORE_CONFIG.minPrepDays) {
    params.set('d', String(config.minPrepDays));
  }
  if (
    config.workingDays.trim() &&
    config.workingDays.trim() !== DEFAULT_STORE_CONFIG.workingDays
  ) {
    params.set('wd', config.workingDays.trim());
  }
  if (
    config.workingHours.trim() &&
    config.workingHours.trim() !== DEFAULT_STORE_CONFIG.workingHours
  ) {
    params.set('wh', config.workingHours.trim());
  }
  if (config.deliveryFee !== DEFAULT_STORE_CONFIG.deliveryFee) {
    params.set('df', String(config.deliveryFee));
  }
  if (config.palette === 'custom') {
    params.set('p', 'custom');
    params.set('cc', encodeColors(resolveThemeColors('custom', config.customColors)));
  } else if (config.palette !== DEFAULT_STORE_CONFIG.palette) {
    params.set('p', config.palette);
  }
  if (config.displayFont !== DEFAULT_STORE_CONFIG.displayFont) {
    params.set('f1', config.displayFont);
  }
  if (config.bodyFont !== DEFAULT_STORE_CONFIG.bodyFont) {
    params.set('f2', config.bodyFont);
  }
  if (config.niche !== DEFAULT_STORE_CONFIG.niche) {
    params.set('nt', config.niche);
  }
  if (config.photoTone !== DEFAULT_STORE_CONFIG.photoTone) {
    params.set('pt', config.photoTone);
  }

  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for iframes or restricted mobile webviews
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
