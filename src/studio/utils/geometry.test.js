import { describe, expect, it, vi } from 'vitest';
import {
  clamp,
  constrainElementPosition,
  formatDimension,
  generateId,
  snapToGridValue,
} from './geometry';

describe('snapToGridValue', () => {
  it('snaps positive and negative values to the nearest grid step', () => {
    expect(snapToGridValue(23)).toBe(20);
    expect(snapToGridValue(27)).toBe(30);
    expect(snapToGridValue(-17)).toBe(-20);
  });

  it('supports a custom grid step', () => {
    expect(snapToGridValue(14, 5)).toBe(15);
  });

  it('rounds normally when the grid step is zero or negative', () => {
    expect(snapToGridValue(12.4, 0)).toBe(12);
    expect(snapToGridValue(12.6, -10)).toBe(13);
  });
});

describe('clamp', () => {
  it('returns values within the supplied range', () => {
    expect(clamp(-5, 0, 100)).toBe(0);
    expect(clamp(50, 0, 100)).toBe(50);
    expect(clamp(150, 0, 100)).toBe(100);
  });

  it('returns the only available boundary when min equals max', () => {
    expect(clamp(4, 10, 10)).toBe(10);
  });
});

describe('constrainElementPosition', () => {
  it('keeps a normal furniture element inside the canvas', () => {
    expect(constrainElementPosition(35, 45, 100, 80)).toEqual({
      x: 35,
      y: 45,
    });
  });

  it('clamps positions against canvas edges', () => {
    expect(constrainElementPosition(-20, -10, 100, 80, 300, 200)).toEqual({
      x: 0,
      y: 0,
    });
    expect(constrainElementPosition(250, 180, 100, 80, 300, 200)).toEqual({
      x: 200,
      y: 120,
    });
  });

  it('uses zero as the maximum position when an element is larger than the canvas', () => {
    expect(constrainElementPosition(50, 50, 1200, 800, 1000, 650)).toEqual({
      x: 0,
      y: 0,
    });
  });
});

describe('generateId', () => {
  it('cleans the prefix and includes timestamp and random parts', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1000);
    vi.spyOn(Math, 'random').mockReturnValue(0.123456);

    expect(generateId('Dining Table!')).toMatch(
      /^dining-table--[a-z0-9]+-[a-z0-9]+$/
    );
  });
});

describe('formatDimension', () => {
  it('rounds dimensions and appends pixels', () => {
    expect(formatDimension(42.4)).toBe('42 px');
    expect(formatDimension(42.5)).toBe('43 px');
  });
});
