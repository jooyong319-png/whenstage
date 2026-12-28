'use client';
import { useSyncExternalStore } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { CAL } from '@/lib/i18nLabels';
import styles from './ThemeToggle.module.css';

type Theme = 'light' | 'dark';
const current = (): Theme => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const serverTheme = (): Theme => 'light';

let temporary: Theme | undefined;

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
    meta.content = theme === 'dark' ? '#0b1220' : '#f2f7f9';
  });
  window.dispatchEvent(new Event('whenstage:theme'));
}

function subscribe(update: () => void) {
  const system = window.matchMedia?.('(prefers-color-scheme: dark)');
  function sync() {
    let saved: string | null | undefined;
    try { saved = temporary ?? localStorage.getItem('theme'); } catch { saved = temporary; }
    apply(saved === 'dark' || saved === 'light' ? saved : system?.matches ? 'dark' : 'light');
  }
  function onStorage(event: StorageEvent) {
    if (event.key === 'theme' || event.key === null) sync();
  }
  window.addEventListener('whenstage:theme', update);
  window.addEventListener('storage', onStorage);
  system?.addEventListener('change', sync);
  apply(current());
  return () => {
    window.removeEventListener('whenstage:theme', update);
    window.removeEventListener('storage', onStorage);
    system?.removeEventListener('change', sync);
  };
}

export function ThemeToggle() {
  const t = CAL[useLocale()];
  const isDark = useSyncExternalStore(subscribe, current, serverTheme) === 'dark';
  const label = isDark ? t.switchToLight : t.switchToDark;
  function toggle() {
    const next = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { temporary = next; }
    apply(next);
  }
  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={label} title={label}>
      <svg className="ic" aria-hidden="true"><use href={isDark ? '#ic-sun' : '#ic-moon'} /></svg>
    </button>
  );
}
