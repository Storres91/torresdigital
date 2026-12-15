interface DemoData { id: string; name: string; mode: string; desktop: string; phone: string; live: string }

/**
 * <demo-viewer>: tab list that swaps the desktop + phone screenshots.
 * Markup is rendered on the server; this only adds behaviour.
 */
export class DemoViewer extends HTMLElement {
  private demos: DemoData[] = [];
  private alt: [string, string] = ['', ''];
  private tabs: HTMLButtonElement[] = [];
  private current = 0;

  connectedCallback(): void {
    this.demos = JSON.parse(this.dataset.demos ?? '[]') as DemoData[];
    this.alt = JSON.parse(this.dataset.alt ?? '["",""]') as [string, string];
    this.tabs = [...this.querySelectorAll<HTMLButtonElement>('[role=tab]')];
    this.tabs.forEach((tab, i) => tab.addEventListener('click', () => this.show(i)));
    this.querySelector('[role=tablist]')?.addEventListener('keydown', (e) => this.onKey(e as KeyboardEvent));
    // Warm the cache once the page is idle.
    setTimeout(() => this.demos.slice(1).forEach((d) => { new Image().src = d.desktop; new Image().src = d.phone; }), 1500);
  }

  private onKey(e: KeyboardEvent): void {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    this.show(this.current + (e.key === 'ArrowRight' ? 1 : -1));
    this.tabs[this.current]?.focus();
  }

  show(index: number): void {
    const n = this.demos.length;
    this.current = ((index % n) + n) % n;
    const d = this.demos[this.current];
    if (!d) return;
    const desk = this.querySelector<HTMLImageElement>('img.d');
    const phone = this.querySelector<HTMLImageElement>('img.m');
    const now = this.querySelector<HTMLElement>('.now');
    const live = this.querySelector<HTMLAnchorElement>('a.live');
    if (live) live.href = d.live;
    if (desk) { desk.src = d.desktop; desk.alt = `${d.name}, ${this.alt[0]}`; }
    if (phone) { phone.src = d.phone; phone.alt = `${d.name}, ${this.alt[1]}`; }
    if (now) {
      const b = document.createElement('b');
      b.textContent = d.name;
      now.replaceChildren(b, ` · ${d.mode}`);
    }
    this.tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === this.current));
      t.tabIndex = i === this.current ? 0 : -1;
    });
  }
}
