import { describe, it, expect } from 'vitest';
import { formatPrice, formatDate, formatTime, pluralize } from './index';

describe('formatPrice', () => {
  it('форматирует цену в рублях', () => {
    expect(formatPrice(1000)).toContain('1');
    expect(formatPrice(1000)).toContain('000');
    expect(formatPrice(1000)).toContain('₽');
  });

  it('форматирует большие числа с разделителями', () => {
    const result = formatPrice(1000000);
    expect(result).toContain('1');
    expect(result).toContain('000');
    expect(result).toContain('000');
  });

  it('форматирует ноль', () => {
    expect(formatPrice(0)).toContain('0');
  });
});

describe('formatDate', () => {
  it('форматирует дату в формате ДД.ММ.ГГГГ', () => {
    const result = formatDate('2024-01-15T10:30:00Z');
    expect(result).toMatch(/\d{2}\.\d{2}\.\d{4}/);
  });

  it('корректно обрабатывает разные даты', () => {
    const result = formatDate('2024-12-25T00:00:00Z');
    expect(result).toContain('25');
    expect(result).toContain('12');
    expect(result).toContain('2024');
  });
});

describe('formatTime', () => {
  it('форматирует секунды', () => {
    expect(formatTime(30)).toBe('30 сек');
    expect(formatTime(59)).toBe('59 сек');
  });

  it('форматирует минуты', () => {
    expect(formatTime(60)).toBe('1 мин');
    expect(formatTime(120)).toBe('2 мин');
    expect(formatTime(90)).toBe('1 мин 30 сек');
  });

  it('форматирует часы', () => {
    expect(formatTime(3600)).toBe('1 ч 0 мин');
    expect(formatTime(3660)).toBe('1 ч 1 мин');
    expect(formatTime(7200)).toBe('2 ч 0 мин');
  });
});

describe('pluralize', () => {
  const words: [string, string, string] = ['объявление', 'объявления', 'объявлений'];

  it('склоняет для 1', () => {
    expect(pluralize(1, words)).toBe('объявление');
    expect(pluralize(21, words)).toBe('объявление');
    expect(pluralize(101, words)).toBe('объявление');
  });

  it('склоняет для 2-4', () => {
    expect(pluralize(2, words)).toBe('объявления');
    expect(pluralize(3, words)).toBe('объявления');
    expect(pluralize(4, words)).toBe('объявления');
    expect(pluralize(22, words)).toBe('объявления');
  });

  it('склоняет для 5-20 и других', () => {
    expect(pluralize(5, words)).toBe('объявлений');
    expect(pluralize(11, words)).toBe('объявлений');
    expect(pluralize(20, words)).toBe('объявлений');
    expect(pluralize(100, words)).toBe('объявлений');
  });
});