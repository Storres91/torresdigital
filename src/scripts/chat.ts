/** The chats people can use on the site: buttons on one side, answers written in advance on the other. Nothing is sent anywhere. */
export interface Reply { text: string; image?: { src: string; alt: string } }
export interface Option {
  /** What the visitor says. It's also the button. */
  say: string;
  reply: (string | Reply)[];
  /** Runs once the answers are on screen. */
  then?: () => void;
  /** The buttons shown next. Without it, the first ones come back. */
  next?: () => Option[];
}
interface Parts { log: HTMLElement; keys: HTMLElement; state: HTMLElement; start: Option[]; event: string }

export function chat({ log, keys, state, start, event }: Parts) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms: number) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  let busy = false;

  function bubble(side: 'c' | 'u', { text, image }: Reply) {
    const d = document.createElement('div');
    d.className = `m ${side} in`;
    d.textContent = text;
    if (image) {
      const i = document.createElement('img');
      Object.assign(i, { src: image.src, alt: image.alt, width: 540, height: 1169 });
      d.append(i);
    }
    log.append(d);
    log.scrollTo({ top: log.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
  }

  function show(options: Option[]) {
    keys.replaceChildren(...options.map((o) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.say;
      b.addEventListener('click', () => pick(o));
      return b;
    }));
  }

  async function pick(o: Option) {
    if (busy) return;
    busy = true;
    const hadFocus = keys.contains(document.activeElement);
    keys.classList.add('off');
    window.umami?.track(event, { dijo: o.say });
    bubble('c', { text: o.say });
    await wait(450);
    for (const r of o.reply) {
      state.textContent = 'escribiendo…';
      await wait(900);
      state.textContent = 'en línea';
      bubble('u', typeof r === 'string' ? { text: r } : r);
    }
    if (o.then) { await wait(350); o.then(); }
    show(o.next?.() ?? start);
    keys.classList.remove('off');
    if (hadFocus) keys.querySelector('button')?.focus({ preventScroll: true });
    busy = false;
  }

  show(start);
}
