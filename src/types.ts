/**
 * Configuration for the AI Type Checker
 */
export interface AICheckerConfig {
  /** OpenAI API key */
  apiKey?: string;
  /** AI model to use (default: gpt-4) */
  model?: string;
  /** Maximum tokens for AI response */
  maxTokens?: number;
  /** Temperature for AI response (0-1) */
  temperature?: number;
}

/**
 * Result from AI type checking
 */
export interface TypeCheckResult {
  /** Whether the type check passed */
  isValid: boolean;
  /** Confidence score (0-1) */
  confidence: number;
  /** Explanation from AI */
  explanation?: string;
  /** Error message if check failed */
  error?: string;
}

/**
 * Type definition for validation
 */
export interface TypeDefinition {
  /** Name of the type */
  name: string;
  /** Description of the expected type */
  description: string;
  /** Example values */
  examples?: unknown[];
  /** Constraints or rules */
  constraints?: string[];
}
