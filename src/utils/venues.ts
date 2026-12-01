import type { PlantcompVenue } from '@/types/plantcomp';

/**
 * Build a Google Maps search URL for a venue.
 *
 * The legacy site used a `gmaps` field that the current Evan venue serializer
 * no longer exposes.
 *
 * @param venue The main venue.
 * @returns A Google Maps search URL.
 */
export function googleMapsUrl(venue: PlantcompVenue): string {
  const query = [venue.name, venue.city].filter((part) => part.length > 0).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
