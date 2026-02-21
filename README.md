# AI Type Checker

An intelligent npm library that uses AI to perform runtime type checking and validation.

## Features

- 🤖 AI-powered type validation using OpenAI
- ✅ Simple boolean return for quick checks
- 🎯 Common validators: email, URL, phone number, date, credit card, UUID, JSON
- 🔧 Custom pattern matching with flexible type definitions
- 💪 TypeScript support with full type definitions
- 🚀 Zero configuration needed - just call functions
- 🔒 Strict TypeScript with no `any` types

## Installation

```bash
npm install ai-type-checker
```

## Setup

Set your OpenAI API key as an environment variable:

```bash
export OPENAI_API_KEY='your-api-key-here'
```

Or create a `.env` file:

```
OPENAI_API_KEY=your-api-key-here
```

## Quick Start

```typescript
import { isEmail, isURL, isPhoneNumber } from 'ai-type-checker';

// Validate email
const validEmail = await isEmail('john@example.com');
console.log(validEmail); // true

// Validate URL
const validURL = await isURL('https://example.com');
console.log(validURL); // true

// Validate phone number
const validPhone = await isPhoneNumber('+1-555-123-4567');
console.log(validPhone); // true
```

## Available Validators

All validators return `Promise<boolean>` and accept an optional configuration parameter.

### `isEmail(value, config?)`

Validates email addresses.

```typescript
await isEmail('user@example.com'); // true
await isEmail('invalid-email'); // false
```

### `isURL(value, config?)`

Validates URLs.

```typescript
await isURL('https://example.com'); // true
await isURL('not-a-url'); // false
```

### `isPhoneNumber(value, config?)`

Validates phone numbers in various formats.

```typescript
await isPhoneNumber('+1-555-123-4567'); // true
await isPhoneNumber('555-1234'); // true
```

### `isDate(value, config?)`

Validates dates in common formats.

```typescript
await isDate('2024-01-01'); // true
await isDate('01/15/2024'); // true
await isDate('invalid'); // false
```

### `isCreditCard(value, config?)`

Validates credit card numbers.

```typescript
await isCreditCard('4532-1488-0343-6467'); // true
await isCreditCard('1234'); // false
```

### `isUUID(value, config?)`

Validates UUIDs (v4).

```typescript
await isUUID('550e8400-e29b-41d4-a716-446655440000'); // true
await isUUID('not-a-uuid'); // false
```

### `isJSON(value, config?)`

Validates JSON strings or objects.

```typescript
await isJSON('{"key": "value"}'); // true
await isJSON({ key: 'value' }); // true
```

### `matchesPattern(value, pattern, config?)`

Custom validation with type definitions.

```typescript
import { matchesPattern } from 'ai-type-checker';

const isValid = await matchesPattern(
  { x: 10, y: 20 },
  {
    name: 'Coordinate',
    description: 'A 2D coordinate with x and y values',
    examples: [{ x: 0, y: 0 }, { x: 100, y: 50 }],
    constraints: ['Must have numeric x and y properties']
  }
);
```

## Configuration

All validators accept an optional configuration object:

```typescript
import { isEmail } from 'ai-type-checker';

const config = {
  apiKey: 'your-api-key',      // OpenAI API key (default: env var)
  model: 'gpt-3.5-turbo',      // AI model (default: 'gpt-3.5-turbo')
  maxTokens: 150,              // Max tokens (default: 150)
  temperature: 0.1,            // Temperature 0-1 (default: 0.1)
};

await isEmail('test@example.com', config);
```

## Type Definition

For custom pattern matching:

```typescript
interface TypeDefinition {
  name: string;              // Type name
  description: string;       // Description of the type
  examples?: unknown[];      // Example values
  constraints?: string[];    // Additional constraints
}
```

## Examples

### Basic Validation

```typescript
import { isEmail, isURL, isPhoneNumber } from 'ai-type-checker';

// Email validation
if (await isEmail(userInput)) {
  console.log('Valid email address');
}

// URL validation
if (await isURL(websiteUrl)) {
  console.log('Valid URL');
}

// Phone validation
if (await isPhoneNumber(phoneNumber)) {
  console.log('Valid phone number');
}
```

### Custom Pattern Validation

```typescript
import { matchesPattern } from 'ai-type-checker';

// Validate API response structure
const apiResponse = {
  user: { id: 1, name: 'Jane' },
  status: 'success',
};

const isValid = await matchesPattern(apiResponse, {
  name: 'APIResponse',
  description: 'API response with user and status',
  constraints: ['Must have user object', 'Status should be success or error'],
});

console.log(isValid); // true or false
```

### With Custom Configuration

```typescript
import { isEmail } from 'ai-type-checker';

const config = {
  apiKey: process.env.CUSTOM_OPENAI_KEY,
  model: 'gpt-4',
  temperature: 0.2,
};

const isValid = await isEmail('test@example.com', config);
```

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required unless passed in config)

## Error Handling

All validators throw errors if the OpenAI API key is not configured:

```typescript
try {
  await isEmail('test@example.com');
} catch (error) {
  console.error('OpenAI API key is required');
}
```

## TypeScript

Full TypeScript support with strict typing and no `any` types:

```typescript
import { isEmail, matchesPattern, TypeDefinition } from 'ai-type-checker';

// All validators are fully typed
const result: boolean = await isEmail('test@example.com');

// Type definitions are strictly typed
const pattern: TypeDefinition = {
  name: 'User',
  description: 'A user object',
  examples: [{ name: 'John', age: 30 }],
};
```

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

