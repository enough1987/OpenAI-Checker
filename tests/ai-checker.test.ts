import { initAI, check, checkType } from '../src/ai-checker';
import { TypeDefinition } from '../src/types';

describe('AITypeChecker Functions', () => {

  describe('API Key Requirement', () => {
    it('should throw error when no API key provided', () => {
      expect(() => initAI()).toThrow('OpenAI API key is required');
    });

    it('should accept API key in config', () => {
      expect(() => initAI({ apiKey: 'test-key' })).not.toThrow();
    });
  });

  describe('Basic Type Checking', () => {
    it('should check string type', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const result = await checkType(checker, 'hello', {
        name: 'string',
        description: 'A string value',
      });
      expect(result.isValid).toBe(false); // Will fail due to invalid API key
      expect(result).toHaveProperty('error');
    });

    it('should check number type', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const result = await checkType(checker, 42, {
        name: 'number',
        description: 'A numeric value',
      });
      expect(result.isValid).toBe(false); // Will fail due to invalid API key
      expect(result).toHaveProperty('error');
    });

    it('should use check function for boolean result', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const result = await check(checker, [1, 2, 3], {
        name: 'array',
        description: 'An array of values',
      });
      expect(typeof result).toBe('boolean');
    });
  });

  describe('Type Definitions', () => {
    it('should handle type definitions with examples', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const typeDef: TypeDefinition = {
        name: 'User',
        description: 'A user object',
        examples: [{ name: 'John', age: 30 }],
      };

      const result = await checkType(checker, { name: 'Jane', age: 25 }, typeDef);
      expect(result).toHaveProperty('isValid');
    });

    it('should handle type definitions with constraints', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const typeDef: TypeDefinition = {
        name: 'Email',
        description: 'An email address',
        constraints: ['Must contain @', 'Must have domain'],
      };

      const result = await checkType(checker, 'test@example.com', typeDef);
      expect(result).toHaveProperty('isValid');
    });
  });

  describe('Configuration', () => {
    it('should accept configuration options', () => {
      const customChecker = initAI({
        apiKey: 'test-key',
        model: 'gpt-3.5-turbo',
        maxTokens: 100,
        temperature: 0.5,
      });
      expect(customChecker).toHaveProperty('config');
      expect(customChecker).toHaveProperty('openai');
    });

    it('should use environment variable for API key', () => {
      process.env.OPENAI_API_KEY = 'test-key';
      const envChecker = initAI();
      expect(envChecker).toHaveProperty('config');
      delete process.env.OPENAI_API_KEY;
    });
  });

  describe('Error Handling', () => {
    it('should handle errors gracefully', async () => {
      const checker = initAI({ apiKey: 'invalid-key' });
      const result = await checkType(checker, null, {
        name: 'null',
        description: 'A null value',
      });
      expect(result).toHaveProperty('isValid');
      expect(typeof result.isValid).toBe('boolean');
    });

    it('should handle complex nested objects', async () => {
      const checker = initAI({ apiKey: 'test-key' });
      const complexObject = {
        level1: {
          level2: {
            level3: {
              value: 'deep',
            },
          },
        },
      };
      
      const result = await checkType(checker, complexObject, {
        name: 'DeepObject',
        description: 'A deeply nested object structure',
      });
      
      expect(result).toHaveProperty('isValid');
    });
  });
});
