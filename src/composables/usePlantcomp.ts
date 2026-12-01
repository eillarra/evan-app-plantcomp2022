import { computed } from 'vue';
import type { ComputedRef } from 'vue';
import { useEventStore } from '@evan/stores/event';
import { passedImportantDate } from '@evan/utils/dates';

import type {
  ImportantDateDisplay,
  PlantcompContent,
  PlantcompEvent,
  PlantcompFile,
  PlantcompSession,
  SponsorLogo,
} from '@/types/plantcomp';
import { contentFiles } from '@/utils/content';
import { formatDateOnly, formatDeadline, formatEventDates, formatImportantDate } from '@/utils/dates';
import { feeRows, hasEarlyFees } from '@/utils/fees';
import { findTrackId, groupProgramSessions, sessionsForTrack } from '@/utils/program';
import { googleMapsUrl } from '@/utils/venues';

/**
 * PlantComp's view on the shared Evan event store.
 *
 * The Evan API returns more fields than the shared `@evan/types` describe
 * (content files, track slugs, sponsor files), so the store data is narrowed
 * to the shapes the legacy site actually rendered.
 *
 * @returns The event, content and derived data used by the pages.
 */
export function usePlantcomp() {
  const store = useEventStore();

  const event = computed<PlantcompEvent | undefined>(() => store.event as unknown as PlantcompEvent | undefined);
  const contents = computed(() => store.contentsDict as unknown as Record<string, PlantcompContent>);
  const sessions = computed<readonly PlantcompSession[]>(
    () => store.sessions as unknown as readonly PlantcompSession[],
  );

  const eventDates = computed<string>(() =>
    event.value ? formatEventDates(event.value.start_date, event.value.end_date) : '',
  );

  const importantDates = computed<ImportantDateDisplay[]>(() => {
    const dates = event.value?.extra_data?.important_dates ?? [];
    return [...dates]
      .sort((a, b) => a.start_date.localeCompare(b.start_date))
      .map((date) => ({
        label: date.label,
        formatted: formatImportantDate(date),
        isPast: passedImportantDate(date),
      }));
  });

  const abstractDeadline = computed<ImportantDateDisplay | undefined>(() =>
    importantDates.value.find((date) => date.label.toLowerCase().includes('submission deadline')),
  );

  const earlyDeadline = computed<string | null>(() => formatDeadline(event.value?.registration_early_deadline ?? null));
  const registrationStartDate = computed<string>(() =>
    event.value ? formatDateOnly(event.value.registration_start_date) : '',
  );

  const fees = computed(() => feeRows(event.value?.fees ?? []));
  const earlyFeesExist = computed<boolean>(() => hasEarlyFees(fees.value));

  const sponsors = computed<SponsorLogo[]>(() =>
    (event.value?.sponsors ?? [])
      .map((sponsor) => ({
        id: sponsor.id,
        name: sponsor.name,
        website: sponsor.website,
        logo: sponsor.files.find((file) => file.visibility === 'public')?.file ?? '',
      }))
      .filter((sponsor) => sponsor.logo.length > 0),
  );

  const mainVenue = computed(() => event.value?.venues?.find((venue) => venue.is_main));
  const venueMapUrl = computed<string | undefined>(() =>
    mainVenue.value ? googleMapsUrl(mainVenue.value) : undefined,
  );

  const keynotes = computed(() => sessionsForTrack(sessions.value, findTrackId(event.value?.tracks ?? [], 'keynotes')));
  const workshops = computed(() =>
    sessionsForTrack(sessions.value, findTrackId(event.value?.tracks ?? [], 'workshops')),
  );
  const programDays = computed(() => groupProgramSessions(sessions.value));

  const contactEmail = computed<string>(() => store.contactEmail);
  const contactHref = computed<string>(() => `mailto:${contactEmail.value}`);

  /**
   * Return a reactive content block's text by key.
   *
   * @param key The content key, e.g. "venue.reach".
   * @returns The markdown text, if present.
   */
  function contentText(key: string): ComputedRef<string | undefined> {
    return computed(() => contents.value[key]?.value);
  }

  /**
   * Return a reactive content block's public files by key.
   *
   * @param key The content key, e.g. "photos".
   * @returns The public files attached to the block.
   */
  function contentFilesRef(key: string): ComputedRef<readonly PlantcompFile[]> {
    return computed(() => contentFiles(contents.value[key]));
  }

  return {
    event,
    contents,
    sessions,
    eventDates,
    importantDates,
    abstractDeadline,
    earlyDeadline,
    registrationStartDate,
    fees,
    earlyFeesExist,
    sponsors,
    mainVenue,
    venueMapUrl,
    keynotes,
    workshops,
    programDays,
    contactEmail,
    contactHref,
    contentText,
    contentFilesRef,
  };
}
