// src/hooks/useCharacters.ts
import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { getCharacters } from '../api/rmApi';
import type { CharactersResponse } from '../types';

export function useCharacters(page: number, name?: string) {
  // Normalize the name so the query key stays stable
  const safeName = name ?? '';

  // Including page + name ensures cache separation for each search
  const queryKey = ['characters', page, safeName] as const;

  // Extracted options object for clarity and maintainability
  const options = {
    queryKey,
    queryFn: async () => getCharacters(page, name),
    keepPreviousData: true, // keeps old table visible while new page loads
    staleTime: 1000 * 60 * 2, // characters list doesn't change often
  } as UseQueryOptions<
    CharactersResponse,
    Error,
    CharactersResponse,
    typeof queryKey
  >;

  return useQuery(options);
}
