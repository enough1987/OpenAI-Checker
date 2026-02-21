import { isEmail, isURL, isPhoneNumber, isDate, isCreditCard, isUUID, isJSON, matchesPattern } from '../src/index';

describe('Index exports', () => {
  it('should export isEmail function', () => {
    expect(typeof isEmail).toBe('function');
  });

  it('should export isURL function', () => {
    expect(typeof isURL).toBe('function');
  });

  it('should export isPhoneNumber function', () => {
    expect(typeof isPhoneNumber).toBe('function');
  });

  it('should export isDate function', () => {
    expect(typeof isDate).toBe('function');
  });

  it('should export isCreditCard function', () => {
    expect(typeof isCreditCard).toBe('function');
  });

  it('should export isUUID function', () => {
    expect(typeof isUUID).toBe('function');
  });

  it('should export isJSON function', () => {
    expect(typeof isJSON).toBe('function');
  });

  it('should export matchesPattern function', () => {
    expect(typeof matchesPattern).toBe('function');
  });
});
