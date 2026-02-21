import { initAI, check } from './ai-checker';
import { TypeDefinition, AICheckerConfig } from './types';

/**
 * Check if value is a valid email
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isEmail(value: string, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'Email',
    description: 'A valid email address',
    constraints: ['Must contain @ symbol', 'Must have domain extension'],
  });
}

/**
 * Check if value is a valid URL
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isURL(value: string, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'URL',
    description: 'A valid URL',
    constraints: ['Must start with http:// or https://', 'Must have valid domain'],
  });
}

/**
 * Check if value is a valid phone number
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isPhoneNumber(value: unknown, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'PhoneNumber',
    description: 'A valid phone number',
    constraints: ['May include country code', 'May contain dashes or spaces'],
  });
}

/**
 * Check if value is a valid date
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isDate(value: unknown, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'Date',
    description: 'A valid date in any common format',
    examples: ['2024-01-01', '01/01/2024', new Date().toISOString()],
  });
}

/**
 * Check if value is a valid credit card number
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isCreditCard(value: unknown, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'CreditCard',
    description: 'A valid credit card number',
    constraints: ['13-19 digits', 'May contain spaces or dashes'],
  });
}

/**
 * Check if value is a valid UUID
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isUUID(value: unknown, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'UUID',
    description: 'A valid UUID (v4)',
    examples: ['550e8400-e29b-41d4-a716-446655440000'],
  });
}

/**
 * Check if value is a valid JSON
 * @param value - Value to check
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function isJSON(value: unknown, config?: AICheckerConfig): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, {
    name: 'JSON',
    description: 'A valid JSON string or object',
  });
}

/**
 * Check if value matches a custom pattern
 * @param value - Value to check
 * @param pattern - Type definition pattern
 * @param config - Optional AI checker config (uses env var if not provided)
 */
export async function matchesPattern(
  value: unknown,
  pattern: TypeDefinition,
  config?: AICheckerConfig
): Promise<boolean> {
  const checker = initAI(config || { apiKey: process.env.OPENAI_API_KEY });
  return check(checker, value, pattern);
}

/**
 * Create a custom checker function with a predefined type definition
 * @param typeDefinition - The type definition for validation
 * @param defaultConfig - Optional default configuration for the checker
 * @returns A validation function that checks values against the type definition
 * 
 * @example
 * ```typescript
 * // Create a custom IP address validator
 * const isIPAddress = createCustomChecker({
 *   name: 'IPAddress',
 *   description: 'A valid IPv4 or IPv6 address',
 *   examples: ['192.168.1.1', '2001:0db8:85a3:0000:0000:8a2e:0370:7334'],
 * });
 * 
 * await isIPAddress('192.168.1.1'); // true
 * await isIPAddress('invalid'); // false
 * ```
 */
export function createCustomChecker(
  typeDefinition: TypeDefinition,
  defaultConfig?: AICheckerConfig
): (value: unknown, config?: AICheckerConfig) => Promise<boolean> {
  return async (value: unknown, config?: AICheckerConfig): Promise<boolean> => {
    const finalConfig = config || defaultConfig || { apiKey: process.env.OPENAI_API_KEY };
    const checker = initAI(finalConfig);
    return check(checker, value, typeDefinition);
  };
}
