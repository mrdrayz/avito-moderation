import { describe, it, expect } from 'vitest';
import type { 
  Advertisement, 
  AdStatus, 
  AdPriority, 
  RejectionReason,
  Pagination,
  StatsPeriod 
} from './index';

describe('Types', () => {
  it('AdStatus имеет правильные значения', () => {
    const statuses: AdStatus[] = ['pending', 'approved', 'rejected', 'draft'];
    expect(statuses).toHaveLength(4);
  });

  it('AdPriority имеет правильные значения', () => {
    const priorities: AdPriority[] = ['normal', 'urgent'];
    expect(priorities).toHaveLength(2);
  });

  it('RejectionReason имеет правильные значения', () => {
    const reasons: RejectionReason[] = [
      'Запрещенный товар',
      'Неверная категория',
      'Некорректное описание',
      'Проблемы с фото',
      'Подозрение на мошенничество',
      'Другое',
    ];
    expect(reasons).toHaveLength(6);
  });

  it('StatsPeriod имеет правильные значения', () => {
    const periods: StatsPeriod[] = ['today', 'week', 'month', 'custom'];
    expect(periods).toHaveLength(4);
  });

  it('Advertisement объект может быть создан с правильной структурой', () => {
    const ad: Advertisement = {
      id: 1,
      title: 'Test',
      description: 'Test description',
      price: 1000,
      category: 'Electronics',
      categoryId: 1,
      status: 'pending',
      priority: 'normal',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      images: [],
      seller: {
        id: 1,
        name: 'Test Seller',
        rating: '4.5',
        totalAds: 10,
        registeredAt: '2023-01-01T00:00:00Z',
      },
      characteristics: {},
      moderationHistory: [],
    };

    expect(ad.id).toBe(1);
    expect(ad.status).toBe('pending');
  });

  it('Pagination объект имеет правильную структуру', () => {
    const pagination: Pagination = {
      currentPage: 1,
      totalPages: 10,
      totalItems: 100,
      itemsPerPage: 10,
    };

    expect(pagination.currentPage).toBe(1);
    expect(pagination.totalItems).toBe(100);
  });
});