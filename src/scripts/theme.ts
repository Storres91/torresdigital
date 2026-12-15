type Mode = 'light' | 'dark';
const KEY = 'mode';

const current = (): Mode =>
  (document.documentElement.dataset.theme as Mode | undefined) ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

/** Wires the floating switch. Until the visitor picks, the page follows the device. */
export function initThemeToggle(btn: HTMLElement | null): void {
  if (!btn) return;
  const root = document.documentElement;
  // Make the icon match even when no choice is saved yet.
  if (!root.dataset.theme) root.dataset.theme = current();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (!saved) root.dataset.theme = e.matches ? 'dark' : 'light';
  });
  btn.addEventListener('click', () => {
    const next: Mode = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch {}
  });
}
