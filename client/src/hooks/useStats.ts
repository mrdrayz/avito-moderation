import { useState, useEffect, useCallback } from 'react';
import { statsApi } from '@/api';
import type { StatsSummary, ActivityData, DecisionsData, StatsPeriod } from '@/types';

interface UseStatsReturn {
  summary: StatsSummary | null;
  activityData: ActivityData[];
  decisionsData: DecisionsData | null;
  categoriesData: Record<string, number>;
  loading: boolean;
  error: string | null;
  period: StatsPeriod;
  setPeriod: (period: StatsPeriod) => void;
  refetch: () => void;
}

export const useStats = (): UseStatsReturn => {
  const [summary, setSummary] = useState<StatsSummary | null>(null);
  const [activityData, setActivityData] = useState<ActivityData[]>([]);
  const [decisionsData, setDecisionsData] = useState<DecisionsData | null>(null);
  const [categoriesData, setCategoriesData] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<StatsPeriod>('week');

  const fetchStats = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      // Загружаем все данные параллельно
      const [summaryRes, activityRes, decisionsRes, categoriesRes] = await Promise.all([
        statsApi.getSummary(period, undefined, undefined, signal),
        statsApi.getActivityChart(period, undefined, undefined, signal),
        statsApi.getDecisionsChart(period, undefined, undefined, signal),
        statsApi.getCategoriesChart(period, undefined, undefined, signal),
      ]);

      setSummary(summaryRes);
      setActivityData(activityRes);
      setDecisionsData(decisionsRes);
      setCategoriesData(categoriesRes);
    } catch (err) {
      if (err instanceof Error && err.name === 'CanceledError') {
        return;
      }
      setError(err instanceof Error ? err.message : 'Ошибка загрузки статистики');
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    const abortController = new AbortController();
    fetchStats(abortController.signal);
    return () => abortController.abort();
  }, [fetchStats]);

  const refetch = useCallback(() => {
    fetchStats();
  }, [fetchStats]);

  return {
    summary,
    activityData,
    decisionsData,
    categoriesData,
    loading,
    error,
    period,
    setPeriod,
    refetch,
  };
};