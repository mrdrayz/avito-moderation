import { describe, it, expect, vi } from 'vitest';

vi.mock('axios', () => {
  return {
    default: {
      create: vi.fn(() => ({
        get: vi.fn().mockResolvedValue({ data: {} }),
        post: vi.fn().mockResolvedValue({ data: {} }),
      })),
    },
  };
});

describe('adsApi', () => {
  it('модуль экспортирует adsApi', async () => {
    const { adsApi } = await import('./index');
    expect(adsApi).toBeDefined();
    expect(typeof adsApi.getAds).toBe('function');
    expect(typeof adsApi.getAdById).toBe('function');
    expect(typeof adsApi.approveAd).toBe('function');
    expect(typeof adsApi.rejectAd).toBe('function');
    expect(typeof adsApi.requestChanges).toBe('function');
  });
});

describe('statsApi', () => {
  it('модуль экспортирует statsApi', async () => {
    const { statsApi } = await import('./index');
    expect(statsApi).toBeDefined();
    expect(typeof statsApi.getSummary).toBe('function');
    expect(typeof statsApi.getActivityChart).toBe('function');
    expect(typeof statsApi.getDecisionsChart).toBe('function');
    expect(typeof statsApi.getCategoriesChart).toBe('function');
  });
});

describe('moderatorApi', () => {
  it('модуль экспортирует moderatorApi', async () => {
    const { moderatorApi } = await import('./index');
    expect(moderatorApi).toBeDefined();
    expect(typeof moderatorApi.getCurrentModerator).toBe('function');
  });
});

describe('API structure', () => {
  it('все функции API определены корректно', async () => {
    const api = await import('./index');
    
    expect(api.adsApi).toHaveProperty('getAds');
    expect(api.adsApi).toHaveProperty('getAdById');
    expect(api.adsApi).toHaveProperty('approveAd');
    expect(api.adsApi).toHaveProperty('rejectAd');
    expect(api.adsApi).toHaveProperty('requestChanges');
    
    expect(api.statsApi).toHaveProperty('getSummary');
    expect(api.statsApi).toHaveProperty('getActivityChart');
    expect(api.statsApi).toHaveProperty('getDecisionsChart');
    expect(api.statsApi).toHaveProperty('getCategoriesChart');
    
    expect(api.moderatorApi).toHaveProperty('getCurrentModerator');
  });
});