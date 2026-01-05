import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AdsFilters, Advertisement } from '@/types';

// Store для темы
interface ThemeState {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    }),
    {
      name: 'theme-storage',
    }
  )
);

// Store для фильтров объявлений
interface FiltersState {
  filters: AdsFilters;
  setFilters: (filters: Partial<AdsFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: AdsFilters = {
  page: 1,
  limit: 10,
  status: [],
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filters: defaultFilters,
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  resetFilters: () => set({ filters: defaultFilters }),
}));

// Store для выбранных объявлений (bulk операции)
interface SelectedAdsState {
  selectedIds: number[];
  toggleSelection: (id: number) => void;
  selectAll: (ids: number[]) => void;
  clearSelection: () => void;
  isSelected: (id: number) => boolean;
}

export const useSelectedAdsStore = create<SelectedAdsState>((set, get) => ({
  selectedIds: [],
  toggleSelection: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((selectedId) => selectedId !== id)
        : [...state.selectedIds, id],
    })),
  selectAll: (ids) => set({ selectedIds: ids }),
  clearSelection: () => set({ selectedIds: [] }),
  isSelected: (id) => get().selectedIds.includes(id),
}));

// Store для текущего объявления
interface CurrentAdState {
  currentAd: Advertisement | null;
  setCurrentAd: (ad: Advertisement | null) => void;
  adsList: Advertisement[];
  setAdsList: (ads: Advertisement[]) => void;
}

export const useCurrentAdStore = create<CurrentAdState>((set) => ({
  currentAd: null,
  setCurrentAd: (ad) => set({ currentAd: ad }),
  adsList: [],
  setAdsList: (ads) => set({ adsList: ads }),
}));