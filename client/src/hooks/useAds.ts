import { useState, useEffect, useCallback } from 'react';
import { adsApi } from '@/api';
import { useFiltersStore, useCurrentAdStore } from '@/store';
import type { Advertisement, Pagination } from '@/types';

interface UseAdsReturn {
  ads: Advertisement[];
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useAds = (): UseAdsReturn => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { filters } = useFiltersStore();
  const { setAdsList } = useCurrentAdStore();

  const fetchAds = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const response = await adsApi.getAds(filters, signal);
      setAds(response.ads);
      setPagination(response.pagination);
      setAdsList(response.ads); 
    } catch (err) {
      if (err instanceof Error && err.name === 'CanceledError') {
        return;
      }
      setError(err instanceof Error ? err.message : 'Произошла ошибка при загрузке');
    } finally {
      setLoading(false);
    }
  }, [filters, setAdsList]);

  useEffect(() => {
    const abortController = new AbortController();

    fetchAds(abortController.signal);

    return () => {
      abortController.abort();
    };
  }, [fetchAds]);

  const refetch = useCallback(() => {
    fetchAds();
  }, [fetchAds]);

  return { ads, pagination, loading, error, refetch };
};