import { useState, useEffect, useCallback } from 'react';
import { adsApi } from '@/api';
import { useCurrentAdStore } from '@/store';
import type { Advertisement } from '@/types';

interface UseAdReturn {
  ad: Advertisement | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  updateAd: (updatedAd: Advertisement) => void;
}

export const useAd = (id: number): UseAdReturn => {
  const [ad, setAd] = useState<Advertisement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setCurrentAd } = useCurrentAdStore();

  const fetchAd = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const response = await adsApi.getAdById(id, signal);
      setAd(response);
      setCurrentAd(response);
    } catch (err) {
      if (err instanceof Error && err.name === 'CanceledError') {
        return;
      }
      setError(err instanceof Error ? err.message : 'Ошибка загрузки объявления');
    } finally {
      setLoading(false);
    }
  }, [id, setCurrentAd]);

  useEffect(() => {
    const abortController = new AbortController();
    fetchAd(abortController.signal);
    return () => abortController.abort();
  }, [fetchAd]);

  const refetch = useCallback(() => {
    fetchAd();
  }, [fetchAd]);

  const updateAd = useCallback((updatedAd: Advertisement) => {
    setAd(updatedAd);
    setCurrentAd(updatedAd);
  }, [setCurrentAd]);

  return { ad, loading, error, refetch, updateAd };
};