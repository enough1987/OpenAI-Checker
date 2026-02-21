import { createCustomChecker } from '../src/index';

describe('createCustomChecker', () => {
  describe('Basic functionality', () => {
    it('should create a custom checker function', () => {
      const isIPAddress = createCustomChecker({
        name: 'IPAddress',
        description: 'A valid IP address',
      });

      expect(typeof isIPAddress).toBe('function');
    });

    it('should return a function that returns a Promise<boolean>', async () => {
      const checker = createCustomChecker({
        name: 'TestType',
        description: 'A test type',
      });

      const result = checker('test-value', { apiKey: 'test-key' });
      expect(result).toBeInstanceOf(Promise);
    });
  });

  describe('With default config', () => {
    it('should use default config when provided', () => {
      const defaultConfig = {
        apiKey: 'default-key',
        model: 'gpt-4',
      };

      const checker = createCustomChecker(
        {
          name: 'CustomType',
          description: 'A custom type',
        },
        defaultConfig
      );

      expect(typeof checker).toBe('function');
    });

    it('should allow config override', () => {
      const defaultConfig = {
        apiKey: 'default-key',
      };

      const checker = createCustomChecker(
        {
          name: 'CustomType',
          description: 'A custom type',
        },
        defaultConfig
      );

      // Should not throw even with override config
      expect(() => checker('value', { apiKey: 'override-key' })).not.toThrow();
    });
  });

  describe('Type definition', () => {
    it('should accept type definitions with examples', () => {
      const checker = createCustomChecker({
        name: 'IPAddress',
        description: 'A valid IP address',
        examples: ['192.168.1.1', '10.0.0.1'],
      });

      expect(typeof checker).toBe('function');
    });

    it('should accept type definitions with constraints', () => {
      const checker = createCustomChecker({
        name: 'Username',
        description: 'A valid username',
        constraints: ['3-20 characters', 'alphanumeric only'],
      });

      expect(typeof checker).toBe('function');
    });

    it('should accept type definitions with both examples and constraints', () => {
      const checker = createCustomChecker({
        name: 'Email',
        description: 'A valid email',
        examples: ['user@example.com'],
        constraints: ['Must contain @', 'Must have domain'],
      });

      expect(typeof checker).toBe('function');
    });
  });
});
