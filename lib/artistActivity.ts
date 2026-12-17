import type { Game } from './types';

export interface ArtistActivity {
  text: string;
  events: { id: string; date: string }[];
}

// An editorial comparison only makes sense while every cited listing still matches.
export function resolveActivity(activity: ArtistActivity | undefined, events: Game[]) {
  if (!activity || typeof activity.text !== 'string' || !activity.text.trim() ||
      !Array.isArray(activity.events) || activity.events.length < 2 || activity.events.length > 4) return null;
  const sources: Game[] = [];
  for (const ref of activity.events) {
    const event = events.find(g => g.id === ref?.id);
    if (!event || event.release_date_approx || !event.source_url?.trim() ||
        event.release_date !== ref.date || sources.some(g => g.id === event.id)) return null;
    sources.push(event);
  }
  sources.sort((a, b) => a.release_date.localeCompare(b.release_date));
  if (sources[0].release_date === sources[sources.length - 1].release_date) return null;
  return { text: activity.text, sources };
}
