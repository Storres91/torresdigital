/** Shows the current time in Medellín inside `el`, refreshed every 30 s. */
export function startClock(el: HTMLElement | null): void {
  if (!el) return;
  const fmt = new Intl.DateTimeFormat(el.dataset.locale ?? 'es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: el.dataset.tz ?? 'America/Bogota',
  });
  const tick = () => (el.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 30_000);
}
