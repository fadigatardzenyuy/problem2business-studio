import { describe, it, expect } from 'vitest';

describe('Project Setup', () => {
  it('should pass basic assertion', () => {
    expect(true).toBe(true);
  });

  it('should have Node environment defined', () => {
    expect(process.env.NODE_ENV).toBeDefined();
  });
});