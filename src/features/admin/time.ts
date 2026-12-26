/** Administrative dates use Brasília time, independently of the visitor's device. */
export const ADMIN_TIME_ZONE = 'America/Sao_Paulo';
const DAY = 86_400_000;

export function adminToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: ADMIN_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function adminWhen(value: string | null): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('pt-BR', { timeZone: ADMIN_TIME_ZONE });
}

export function adminPeriod(period: string, fromDate: string, toDate: string, now = new Date()): { from: string; to: string } {
  // Brasília observes UTC−3 without daylight saving time for current reporting periods.
  const midnight = new Date(`${adminToday(now)}T00:00:00-03:00`).getTime();
  if (period === 'custom') {
    return { from: new Date(`${fromDate}T00:00:00-03:00`).toISOString(),
      to: new Date(new Date(`${toDate}T00:00:00-03:00`).getTime() + DAY).toISOString() };
  }
  const days = period === 'today' || period === 'yesterday' ? 1 : Number(period) || 7;
  return { from: new Date(midnight - (period === 'yesterday' ? 1 : days - 1) * DAY).toISOString(),
    to: new Date(midnight + (period === 'yesterday' ? 0 : 1) * DAY).toISOString() };
}
