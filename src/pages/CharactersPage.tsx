import { useState } from 'react';
import SearchInput from '../components/SearchInput';
import CharacterCard from '../components/CharacterCard';
import { useCharacters } from '../hooks/useCharacters';
import { useSearchStore } from '../state/searchStore';

export default function CharactersPage() {
  // The global search value from Zustand
  const q = useSearchStore((s) => s.q);

  // Local pagination state
  const [page, setPage] = useState(1);

  // When searching, we always return to page 1
  const pageToUse = q ? 1 : page;

  // Fetch characters based on page + search
  const { data, isLoading, isError, error, isFetching } = useCharacters(
    pageToUse,
    q || undefined
  );

  // Extract safe values with fallbacks
  const results = data?.results ?? [];
  const totalPages = data?.info?.pages ?? 1;
  const hasPrev = Boolean(data?.info?.prev);
  const hasNext = Boolean(data?.info?.next);

  return (
    <div style={{ padding: 20 }}>
      <h1>Characters</h1>

      {/* Input that updates the global search state */}
      <SearchInput />

      {isLoading ? (
        <p>Loading...</p>
      ) : isError ? (
        <p>Error: {error?.message}</p>
      ) : (
        <>
          {/* Characters Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, 220px)',
              gap: 12,
              marginTop: 16,
            }}
          >
            {results.map((c) => (
              <CharacterCard key={c.id} c={c} />
            ))}
          </div>

          {/* Pagination Controls */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              marginTop: 16,
            }}
          >
            {/* Prev button disabled when no prev page or when searching */}
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!hasPrev || q !== ''}
            >
              Prev
            </button>

            <div>
              Page {pageToUse} / {totalPages}
            </div>

            {/* Next button disabled when no next page or when searching */}
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasNext || q !== ''}
            >
              Next
            </button>

            {/* Small fetching indicator */}
            {isFetching ? (
              <span style={{ marginLeft: 8 }}>Refreshing...</span>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}
