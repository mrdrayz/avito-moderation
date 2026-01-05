// Статусы объявлений
export type AdStatus = 'pending' | 'approved' | 'rejected' | 'draft';

// Приоритет объявления
export type AdPriority = 'normal' | 'urgent';

// Причины отклонения
export type RejectionReason =
  | 'Запрещенный товар'
  | 'Неверная категория'
  | 'Некорректное описание'
  | 'Проблемы с фото'
  | 'Подозрение на мошенничество'
  | 'Другое';

// Продавец
export interface Seller {
  id: number;
  name: string;
  rating: string;
  totalAds: number;
  registeredAt: string;
}

// История модерации
export interface ModerationHistory {
  id: number;
  moderatorId: number;
  moderatorName: string;
  action: 'approved' | 'rejected' | 'requestChanges';
  reason: string | null;
  comment: string;
  timestamp: string;
}

// Объявление
export interface Advertisement {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  categoryId: number;
  status: AdStatus;
  priority: AdPriority;
  createdAt: string;
  updatedAt: string;
  images: string[];
  seller: Seller;
  characteristics: Record<string, string>;
  moderationHistory: ModerationHistory[];
}

// Пагинация
export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

// Ответ списка объявлений
export interface AdsResponse {
  ads: Advertisement[];
  pagination: Pagination;
}

// Параметры фильтрации
export interface AdsFilters {
  page?: number;
  limit?: number;
  status?: AdStatus[];
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'createdAt' | 'price' | 'priority';
  sortOrder?: 'asc' | 'desc';
}

// Статистика
export interface StatsSummary {
  totalReviewed: number;
  totalReviewedToday: number;
  totalReviewedThisWeek: number;
  totalReviewedThisMonth: number;
  approvedPercentage: number;
  rejectedPercentage: number;
  requestChangesPercentage: number;
  averageReviewTime: number;
}

// Данные активности
export interface ActivityData {
  date: string;
  approved: number;
  rejected: number;
  requestChanges: number;
}

// Данные решений
export interface DecisionsData {
  approved: number;
  rejected: number;
  requestChanges: number;
}

// Модератор
export interface Moderator {
  id: number;
  name: string;
  email: string;
  role: string;
  statistics: {
    totalReviewed: number;
    todayReviewed: number;
    thisWeekReviewed: number;
    thisMonthReviewed: number;
    averageReviewTime: number;
    approvalRate: number;
  };
  permissions: string[];
}

// Периоды для статистики
export type StatsPeriod = 'today' | 'week' | 'month' | 'custom';