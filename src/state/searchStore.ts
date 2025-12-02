import { create } from 'zustand';

type SearchState = {
    q: string;
    setQ: (s: string) => void;
};

// Zustand store for managing global search query state.
// `q` holds the current search string.
// `setQ` updates the search string value.
export const useSearchStore = create<SearchState>((set) => ({
    q: '',
    setQ: (s: string) => set({ q: s }),
}));
