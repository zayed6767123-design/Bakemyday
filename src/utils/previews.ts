import type { StoreConfig } from '../types/bakery';

export interface SavedPreview {
  id: string;
  label: string;
  updatedAt: string;
  config: StoreConfig;
}

const STORAGE_PREVIEWS_KEY = 'zayed_builds_saved_previews_v1';

function createId(): string {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function loadSavedPreviews(): SavedPreview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_PREVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is SavedPreview =>
        Boolean(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.label === 'string' &&
        typeof entry.updatedAt === 'string' &&
        Boolean(entry.config) &&
        typeof entry.config === 'object'
    );
  } catch {
    return [];
  }
}

function persistPreviews(list: SavedPreview[]): void {
  try {
    localStorage.setItem(STORAGE_PREVIEWS_KEY, JSON.stringify(list));
  } catch {
    // ignore quota errors
  }
}

export function upsertSavedPreview(
  config: StoreConfig,
  existingId?: string | null
): { list: SavedPreview[]; saved: SavedPreview } {
  const current = loadSavedPreviews();
  const label = config.name.trim() || 'متجر جديد';
  const now = new Date().toISOString();

  if (existingId) {
    const idx = current.findIndex((item) => item.id === existingId);
    if (idx !== -1) {
      const updated: SavedPreview = {
        ...current[idx],
        label,
        updatedAt: now,
        config: { ...config, customColors: { ...config.customColors } },
      };
      const next = [...current];
      next[idx] = updated;
      persistPreviews(next);
      return { list: next, saved: updated };
    }
  }

  const created: SavedPreview = {
    id: createId(),
    label,
    updatedAt: now,
    config: { ...config, customColors: { ...config.customColors } },
  };
  const next = [created, ...current];
  persistPreviews(next);
  return { list: next, saved: created };
}

export function duplicateSavedPreview(id: string): SavedPreview[] {
  const current = loadSavedPreviews();
  const target = current.find((item) => item.id === id);
  if (!target) return current;
  const copy: SavedPreview = {
    id: createId(),
    label: `${target.label} (نسخة)`,
    updatedAt: new Date().toISOString(),
    config: {
      ...target.config,
      name: `${target.config.name} (نسخة)`,
      customColors: { ...target.config.customColors },
    },
  };
  const next = [copy, ...current];
  persistPreviews(next);
  return next;
}

export function deleteSavedPreview(id: string): SavedPreview[] {
  const next = loadSavedPreviews().filter((item) => item.id !== id);
  persistPreviews(next);
  return next;
}

export function getStoreCartKey(config: Pick<StoreConfig, 'niche' | 'name' | 'whatsappNumber'>): string {
  const slug = `${config.niche}_${config.name}_${config.whatsappNumber}`
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .slice(0, 64);
  return `zayed_cart_v2_${slug || 'default'}`;
}

export function downloadPreviewsBackup(list: SavedPreview[]): void {
  const blob = new Blob([JSON.stringify(list, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `zayed-builds-clients-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function mergeImportedPreviews(rawJson: string): SavedPreview[] | null {
  try {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return null;
    const valid = parsed.filter(
      (entry): entry is SavedPreview =>
        Boolean(entry) &&
        typeof entry.label === 'string' &&
        Boolean(entry.config) &&
        typeof entry.config === 'object'
    );
    if (valid.length === 0) return null;

    const current = loadSavedPreviews();
    const seen = new Set(current.map((c) => c.id));
    const additions = valid.map((entry) => ({
      id: typeof entry.id === 'string' && !seen.has(entry.id) ? entry.id : createId(),
      label: entry.label,
      updatedAt:
        typeof entry.updatedAt === 'string' ? entry.updatedAt : new Date().toISOString(),
      config: entry.config,
    }));
    const next = [...additions, ...current];
    persistPreviews(next);
    return next;
  } catch {
    return null;
  }
}
