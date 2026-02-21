import { AICheckerConfig, TypeCheckResult, TypeDefinition } from './types';
import OpenAI from 'openai';

export interface AIResponse {
  openai: OpenAI;
  model: string;
  maxTokens: number;
  temperature: number;
}

// Singleton cache for AI instances
const aiInstanceCache = new Map<string, AIResponse>();

/**
 * Create an AI type checker instance (singleton)
 * @param config - Configuration for AI checker
 * @returns AIChecker instance
 */
export function initAI(config: AICheckerConfig = {}): AIResponse {
  const fullConfig: Required<AICheckerConfig> = {
    apiKey: config.apiKey || process.env.OPENAI_API_KEY || '',
    model: config.model || 'gpt-3.5-turbo',
    maxTokens: config.maxTokens || 150,
    temperature: config.temperature || 0.1,
  };

  // Create cache key from config
  const cacheKey = `${fullConfig.apiKey}-${fullConfig.model}-${fullConfig.maxTokens}-${fullConfig.temperature}`;
  
  // Return cached instance if exists
  const cached = aiInstanceCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  let openai: OpenAI;

  if (fullConfig.apiKey) {
    try {
      const OpenAI = require('openai');
      openai = new OpenAI({
        apiKey: fullConfig.apiKey,
      });
    } catch (error) {
      throw new Error('Failed to initialize OpenAI: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  } else {
    throw new Error('OpenAI API key is required. Please provide apiKey in config or set OPENAI_API_KEY environment variable.');
  }

  const instance: AIResponse = {
    openai,
    model: fullConfig.model,
    maxTokens: fullConfig.maxTokens,
    temperature: fullConfig.temperature,
  };

  // Cache the instance
  aiInstanceCache.set(cacheKey, instance);

  return instance;
}

/**
 * Clear the AI instance cache (useful for testing)
 */
export function clearAICache(): void {
  aiInstanceCache.clear();
}

/**
 * Build the prompt for AI type checking
 */
function buildPrompt<T>(value: T, typeDefinition: TypeDefinition): string {
  const valueStr = JSON.stringify(value, null, 2);
  const examplesStr = typeDefinition.examples
    ? `\nExamples: ${JSON.stringify(typeDefinition.examples)}`
    : '';
  const constraintsStr = typeDefinition.constraints
    ? `\nConstraints: ${typeDefinition.constraints.join(', ')}`
    : '';

  return `
Type: ${typeDefinition.name}
Description: ${typeDefinition.description}${examplesStr}${constraintsStr}

Value to check:
${valueStr}

Does this value match the type definition? Respond with JSON only.
  `.trim();
}

/**
 * Check if a value matches the expected type using AI
 * @param ai - AIChecker instance
 * @param value - The value to check
 * @param typeDefinition - The type definition to check against
 * @returns Promise with TypeCheckResult
 */
export async function checkType<T>(
  ai: AIResponse,
  value: T,
  typeDefinition: TypeDefinition
): Promise<TypeCheckResult> {
  if (!ai || !ai.openai) {
    throw new Error('AI is not configured. Please initialize AI using initAI() first.');
  }

  const prompt = buildPrompt(value, typeDefinition);
  
  const response = await ai.openai.chat.completions.create({
    model: ai.model,
    messages: [
      {
        role: 'system',
        content: 'You are a type checker. Analyze if the given value matches the type definition. Respond with JSON: {"valid": boolean, "confidence": number (0-1), "explanation": string}',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    max_tokens: ai.maxTokens,
    temperature: ai.temperature,
  });

  const content = response.choices[0]?.message?.content || '{}';
  const result = JSON.parse(content);

  return {
    isValid: result.valid === true,
    confidence: result.confidence || 0,
    explanation: result.explanation,
  };
}

/**
 * Simple type check that returns true if valid
 * @param ai - AIChecker instance
 * @param value - The value to check
 * @param typeDefinition - The type definition
 * @returns Promise<boolean>
 */
export async function check<T>(
  ai: AIResponse,
  value: T,
  typeDefinition: TypeDefinition
): Promise<boolean> {
  const result = await checkType(ai, value, typeDefinition);
  return result.isValid;
}
