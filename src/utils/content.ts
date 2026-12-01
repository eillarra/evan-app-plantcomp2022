import type { PlantcompContent, PlantcompFile } from '@/types/plantcomp';

/**
 * Return the files attached to a content block.
 *
 * @param content The content block, if present.
 * @returns The attached public files.
 */
export function contentFiles(content: PlantcompContent | undefined): readonly PlantcompFile[] {
  return (content?.files ?? []).filter((file) => file.visibility === 'public');
}

/**
 * Return the file name of a URL.
 *
 * @param url The file URL.
 * @returns The last path segment.
 */
export function fileName(url: string): string {
  return url.split('/').pop() ?? url;
}
