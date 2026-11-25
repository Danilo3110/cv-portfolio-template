import { describe, expect, it } from 'vitest';
import { formatDuration, formatPeriod, initials, monthsBetween } from './dates.js';

describe('monthsBetween', () => {
  it('counts both the first and the last month', () => {
    expect(monthsBetween('2020-03', '2020-05')).toBe(3);
    expect(monthsBetween('2020-06', '2023-02')).toBe(33);
  });

  it('uses the current month when the job has no end date', () => {
    expect(monthsBetween('2023-03', null, new Date(2026, 10, 25))).toBe(45);
  });
});

describe('formatDuration', () => {
  it('writes years and months in short English form', () => {
    expect(formatDuration(5)).toBe('5 mos');
    expect(formatDuration(12)).toBe('1 yr');
    expect(formatDuration(27)).toBe('2 yrs 3 mos');
    expect(formatDuration(13)).toBe('1 yr 1 mo');
  });
});

describe('formatPeriod', () => {
  it('formats the range and the duration', () => {
    expect(formatPeriod('2023-03', null, new Date(2026, 10, 25))).toEqual({
      range: 'Mar 2023 – Present',
      duration: '3 yrs 9 mos',
    });
  });
});

describe('initials', () => {
  it('takes the first letter of the first two names', () => {
    expect(initials('Lena Vuković')).toBe('LV');
    expect(initials('Ana Marija Ilić')).toBe('AM');
  });
});
