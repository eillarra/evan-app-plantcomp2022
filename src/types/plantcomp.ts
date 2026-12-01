import type { EvanContent, EvanEvent, EvanSession, ImportantDate } from '@evan/types';

/**
 * A public file as returned by the Evan API.
 *
 * Evan's serialized files only expose `id`, `visibility`, `file`,
 * `description` and `tags`; the `name`/`size` fields in `@evan/types` belong
 * to a different serializer.
 */
export interface PlantcompFile {
  readonly id: number;
  readonly self: string;
  readonly visibility: 'public' | 'private';
  readonly file: string;
  readonly description: string;
  readonly tags: string[];
}

/** A content block with its attached public files. */
export interface PlantcompContent extends EvanContent {
  readonly files: PlantcompFile[];
}

/** A track as returned by the Evan API (includes the slug used by the legacy site). */
export interface PlantcompTrack {
  readonly id: number;
  readonly slug: string;
  readonly name: string;
  readonly position: number;
}

/** A sponsor with the public files used for its logo. */
export interface PlantcompSponsor {
  readonly id: number;
  readonly name: string;
  readonly website: string;
  readonly level: number;
  readonly files: PlantcompFile[];
}

/** The venue fields rendered by the legacy site. */
export interface PlantcompVenue {
  readonly id: number;
  readonly is_main: boolean;
  readonly name: string;
  readonly city: string;
  readonly presentation: string;
  readonly website: string;
  readonly google_place_id: string;
}

/** The Evan event with the fields used by the PlantComp site. */
export interface PlantcompEvent extends Omit<
  EvanEvent,
  'tracks' | 'sponsors' | 'venues' | 'sessions' | 'extra_data' | 'registration_url'
> {
  readonly tracks: readonly PlantcompTrack[];
  readonly sponsors: readonly PlantcompSponsor[];
  readonly venues: readonly PlantcompVenue[];
  readonly extra_data: {
    readonly important_dates: readonly ImportantDate[];
  };
  readonly registration_url: string | null;
  readonly is_open_for_abstract_submission: boolean;
  readonly is_closed: boolean;
}

/** A session with public files as returned by the API. */
export interface PlantcompSession extends Omit<EvanSession, 'files'> {
  readonly files: readonly PlantcompFile[];
}

/** An important date formatted for the home page. */
export interface ImportantDateDisplay {
  readonly label: string;
  readonly formatted: string;
  readonly isPast: boolean;
}

/** A fee row rendered in the registration table. */
export interface FeeRow {
  readonly type: string;
  readonly label: string;
  readonly early: string | null;
  readonly late: string;
}

/** A single session inside the program overview. */
export interface ProgramSession {
  readonly id: number;
  readonly time: string;
  readonly title: string;
}

/** The sessions of one program day. */
export interface ProgramDay {
  readonly date: string;
  readonly label: string;
  readonly sessions: ProgramSession[];
}

/** A sponsor with the first file resolved as its logo. */
export interface SponsorLogo {
  readonly id: number;
  readonly name: string;
  readonly website: string;
  readonly logo: string;
}
