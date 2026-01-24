import { describe, it, expect, beforeEach } from 'vitest';
import { useFiltersStore, useThemeStore, useSelectedAdsStore } from './index';

describe('useThemeStore', () => {
  beforeEach(() => {
    useThemeStore.setState({ isDarkMode: false });
  });

  it('начальное значение isDarkMode = false', () => {
    const { isDarkMode } = useThemeStore.getState();
    expect(isDarkMode).toBe(false);
  });

  it('toggleTheme переключает тему', () => {
    const { toggleTheme } = useThemeStore.getState();
    
    toggleTheme();
    expect(useThemeStore.getState().isDarkMode).toBe(true);
    
    toggleTheme();
    expect(useThemeStore.getState().isDarkMode).toBe(false);
  });
});

describe('useFiltersStore', () => {
  beforeEach(() => {
    useFiltersStore.getState().resetFilters();
  });

  it('имеет дефолтные значения фильтров', () => {
    const { filters } = useFiltersStore.getState();
    
    expect(filters.page).toBe(1);
    expect(filters.limit).toBe(10);
    expect(filters.status).toEqual([]);
    expect(filters.sortBy).toBe('createdAt');
    expect(filters.sortOrder).toBe('desc');
  });

  it('setFilters обновляет фильтры', () => {
    const { setFilters } = useFiltersStore.getState();
    
    setFilters({ page: 2, search: 'test' });
    
    const { filters } = useFiltersStore.getState();
    expect(filters.page).toBe(2);
    expect(filters.search).toBe('test');
    expect(filters.limit).toBe(10);
  });

  it('resetFilters сбрасывает фильтры', () => {
    const { setFilters, resetFilters } = useFiltersStore.getState();
    
    setFilters({ page: 5, search: 'test', minPrice: 1000 });
    resetFilters();
    
    const { filters } = useFiltersStore.getState();
    expect(filters.page).toBe(1);
    expect(filters.search).toBeUndefined();
    expect(filters.minPrice).toBeUndefined();
  });
});

describe('useSelectedAdsStore', () => {
  beforeEach(() => {
    useSelectedAdsStore.getState().clearSelection();
  });

  it('начальное состояние - пустой массив', () => {
    const { selectedIds } = useSelectedAdsStore.getState();
    expect(selectedIds).toEqual([]);
  });

  it('toggleSelection добавляет id', () => {
    const { toggleSelection } = useSelectedAdsStore.getState();
    
    toggleSelection(1);
    expect(useSelectedAdsStore.getState().selectedIds).toContain(1);
  });

  it('toggleSelection удаляет id при повторном вызове', () => {
    const { toggleSelection } = useSelectedAdsStore.getState();
    
    toggleSelection(1);
    toggleSelection(1);
    expect(useSelectedAdsStore.getState().selectedIds).not.toContain(1);
  });

  it('selectAll выбирает все переданные id', () => {
    const { selectAll } = useSelectedAdsStore.getState();
    
    selectAll([1, 2, 3, 4, 5]);
    expect(useSelectedAdsStore.getState().selectedIds).toEqual([1, 2, 3, 4, 5]);
  });

  it('clearSelection очищает выбор', () => {
    const { selectAll, clearSelection } = useSelectedAdsStore.getState();
    
    selectAll([1, 2, 3]);
    clearSelection();
    expect(useSelectedAdsStore.getState().selectedIds).toEqual([]);
  });

  it('isSelected проверяет выбран ли элемент', () => {
    const { toggleSelection, isSelected } = useSelectedAdsStore.getState();
    
    toggleSelection(1);
    expect(isSelected(1)).toBe(true);
    expect(isSelected(2)).toBe(false);
  });
});