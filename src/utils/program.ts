import type { PlantcompSession, PlantcompTrack, ProgramDay } from '@/types/plantcomp';

import { formatSessionDay, formatSessionTime, sessionDateKey } from './dates';

const sortByStart = (a: PlantcompSession, b: PlantcompSession): number =>
  new Date(a.start_at).getTime() - new Date(b.start_at).getTime();

/**
 * Find the id of a track by its slug.
 *
 * @param tracks The event tracks.
 * @param slug The track slug (e.g. "keynotes").
 * @returns The track id, or undefined when the track is not used by the event.
 */
export function findTrackId(tracks: readonly PlantcompTrack[], slug: string): number | undefined {
  return tracks.find((track) => track.slug === slug)?.id;
}

/**
 * Return the sessions of a track, ordered by start time.
 *
 * @param sessions The event sessions.
 * @param trackId The track id, if the event defines the track.
 * @returns The matching sessions.
 */
export function sessionsForTrack(
  sessions: readonly PlantcompSession[],
  trackId: number | undefined,
): PlantcompSession[] {
  if (trackId === undefined) {
    return [];
  }

  return sessions
    .filter((session) => session.track === trackId)
    .sort(sortByStart)
    .map((session) => ({
      ...session,
      files: session.files.filter((file) => file.visibility === 'public'),
    }));
}

/**
 * Group sessions by event-local day for the program overview.
 *
 * @param sessions The event sessions.
 * @returns The days with their sessions, in chronological order.
 */
export function groupProgramSessions(sessions: readonly PlantcompSession[]): ProgramDay[] {
  const days = new Map<string, PlantcompSession[]>();

  for (const session of sessions) {
    const key = sessionDateKey(session.start_at);
    const day = days.get(key) ?? [];
    day.push(session);
    days.set(key, day);
  }

  return [...days.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, daySessions]) => ({
      date,
      label: formatSessionDay(daySessions[0].start_at),
      sessions: daySessions.sort(sortByStart).map((session) => ({
        id: session.id,
        time: formatSessionTime(session.start_at),
        title: session.title,
      })),
    }));
}
