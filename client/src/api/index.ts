import axios from 'axios';
import type {
  Advertisement,
  AdsResponse,
  AdsFilters,
  StatsSummary,
  ActivityData,
  DecisionsData,
  Moderator,
  RejectionReason,
  StatsPeriod,
} from '@/types';

// Создаём экземпляр axios с базовыми настройками
const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// API для объявлений
export const adsApi = {
  // Получить список объявлений
  getAds: async (filters: AdsFilters = {}, signal?: AbortSignal): Promise<AdsResponse> => {
    const params = new URLSearchParams();

    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.status?.length) {
      filters.status.forEach((s) => params.append('status', s));
    }
    if (filters.categoryId) params.append('categoryId', filters.categoryId.toString());
    if (filters.minPrice !== undefined) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice !== undefined) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

    const response = await api.get<AdsResponse>(`/ads?${params.toString()}`, { signal });
    return response.data;
  },

  // Получить объявление по ID
  getAdById: async (id: number, signal?: AbortSignal): Promise<Advertisement> => {
    const response = await api.get<Advertisement>(`/ads/${id}`, { signal });
    return response.data;
  },

  // Одобрить объявление
  approveAd: async (id: number): Promise<{ message: string; ad: Advertisement }> => {
    const response = await api.post(`/ads/${id}/approve`);
    return response.data;
  },

  // Отклонить объявление
  rejectAd: async (
    id: number,
    reason: RejectionReason,
    comment?: string
  ): Promise<{ message: string; ad: Advertisement }> => {
    const response = await api.post(`/ads/${id}/reject`, { reason, comment });
    return response.data;
  },

  // Вернуть на доработку
  requestChanges: async (
    id: number,
    reason: RejectionReason,
    comment?: string
  ): Promise<{ message: string; ad: Advertisement }> => {
    const response = await api.post(`/ads/${id}/request-changes`, { reason, comment });
    return response.data;
  },
};

// API для статистики
export const statsApi = {
  // Получить общую статистику
  getSummary: async (
    period?: StatsPeriod,
    startDate?: string,
    endDate?: string,
    signal?: AbortSignal
  ): Promise<StatsSummary> => {
    const params = new URLSearchParams();
    if (period) params.append('period', period);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await api.get<StatsSummary>(`/stats/summary?${params.toString()}`, { signal });
    return response.data;
  },

  // Получить данные активности
  getActivityChart: async (
    period?: StatsPeriod,
    startDate?: string,
    endDate?: string,
    signal?: AbortSignal
  ): Promise<ActivityData[]> => {
    const params = new URLSearchParams();
    if (period) params.append('period', period);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await api.get<ActivityData[]>(`/stats/chart/activity?${params.toString()}`, {
      signal,
    });
    return response.data;
  },

  // Получить данные решений
  getDecisionsChart: async (
    period?: StatsPeriod,
    startDate?: string,
    endDate?: string,
    signal?: AbortSignal
  ): Promise<DecisionsData> => {
    const params = new URLSearchParams();
    if (period) params.append('period', period);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await api.get<DecisionsData>(`/stats/chart/decisions?${params.toString()}`, {
      signal,
    });
    return response.data;
  },

  // Получить данные по категориям
  getCategoriesChart: async (
    period?: StatsPeriod,
    startDate?: string,
    endDate?: string,
    signal?: AbortSignal
  ): Promise<Record<string, number>> => {
    const params = new URLSearchParams();
    if (period) params.append('period', period);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await api.get<Record<string, number>>(
      `/stats/chart/categories?${params.toString()}`,
      { signal }
    );
    return response.data;
  },
};

// API для модератора
export const moderatorApi = {
  // Получить информацию о текущем модераторе
  getCurrentModerator: async (signal?: AbortSignal): Promise<Moderator> => {
    const response = await api.get<Moderator>('/moderators/me', { signal });
    return response.data;
  },
};

export default api;