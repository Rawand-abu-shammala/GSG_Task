import { useQuery } from '@tanstack/react-query';
import { getCharacter, getEpisodesByIds } from '../api/rmApi';
import type { Character, Episode } from '../types';

export function useCharacter(id: string | number) {
  // Fetch the main character data
  // Keeping staleTime slightly high since character data rarely changes
  const charQuery = useQuery<Character, Error>({
    queryKey: ['character', id],
    queryFn: async () => getCharacter(id),
    staleTime: 1000 * 60 * 2,
  });

  // Extract episode IDs from the character's episode URLs
  // Example: "https://.../episode/23" → 23
  const episodeIds = (charQuery.data?.episode ?? [])
    .map((url: string) => {
      const parts = url.split('/');
      return Number(parts.at(-1));
    })
    .filter((n): n is number => Number.isFinite(n) && n > 0);

  // Fetch all episodes for that character
  // Enabled only when episodeIds actually exist
  const episodesQuery = useQuery<Episode[], Error>({
    queryKey: ['characterEpisodes', id, ...episodeIds],
    queryFn: async () => getEpisodesByIds(episodeIds),
    enabled: episodeIds.length > 0,
    staleTime: 1000 * 60 * 5, // episodes almost never change, so longer stale time
  });

  return { charQuery, episodesQuery };
}
