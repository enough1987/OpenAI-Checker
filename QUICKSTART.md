# Quick Start Guide - AI Type Checker

## 📦 Installation

```bash
npm install ai-type-checker
```

## 🔑 Setup API Key

```bash
# Set environment variable
export OPENAI_API_KEY='your-api-key-here'

# Or create .env file
echo "OPENAI_API_KEY=your-api-key-here" > .env
```

## 🚀 Quick Usage

### Simple Validators

```typescript
import { isEmail, isURL, isPhoneNumber } from 'ai-type-checker';

// Validate email - returns true/false
const validEmail = await isEmail('john@example.com');
console.log(validEmail); // true ✅

// Validate URL
const validURL = await isURL('https://example.com');
console.log(validURL); // true ✅

// Validate phone number
const validPhone = await isPhoneNumber('+1-555-123-4567');
console.log(validPhone); // true ✅
```

## 🎯 All Available Validators

```typescript
import {
  isEmail,
  isURL,
  isPhoneNumber,
  isDate,
  isCreditCard,
  isUUID,
  isJSON,
  matchesPattern
} from 'ai-type-checker';

// Email validation
await isEmail('user@example.com'); // true

// URL validation
await isURL('https://example.com'); // true

// Phone number validation
await isPhoneNumber('+1-555-123-4567'); // true

// Date validation
await isDate('2024-01-01'); // true

// Credit card validation
await isCreditCard('4532-1488-0343-6467'); // true

// UUID validation
await isUUID('550e8400-e29b-41d4-a716-446655440000'); // true

// JSON validation
await isJSON('{"key": "value"}'); // true
```

## 🔧 Custom Pattern Matching

```typescript
import { matchesPattern } from 'ai-type-checker';

// Custom validation with type definitions
const isValid = await matchesPattern(
  { x: 10, y: 20 },
  {
    name: 'Coordinate',
    description: 'A 2D coordinate with x and y values',
    examples: [{ x: 0, y: 0 }, { x: 100, y: 50 }],
    constraints: ['Must have numeric x and y properties']
  }
);

console.log(isValid); // true or false
```

## ⚙️ With Custom Configuration

```typescript
import { isEmail } from 'ai-type-checker';

const config = {
  apiKey: 'your-api-key',
  model: 'gpt-4',
  maxTokens: 150,
  temperature: 0.1
};

const result = await isEmail('test@example.com', config);
```

## 📝 Common Use Cases

### Form Validation

```typescript
import { isEmail, isPhoneNumber } from 'ai-type-checker';

async function validateForm(data: any) {
  const errors = [];
  
  if (!await isEmail(data.email)) {
    errors.push('Invalid email address');
  }
  
  if (!await isPhoneNumber(data.phone)) {
    errors.push('Invalid phone number');
  }
  
  return errors;
}
```

### API Response Validation

```typescript
import { matchesPattern } from 'ai-type-checker';

const apiResponse = {
  user: { id: 1, name: 'John' },
  status: 'success'
};

const isValid = await matchesPattern(apiResponse, {
  name: 'APIResponse',
  description: 'API response with user and status',
  constraints: [
    'Must have user object with id and name',
    'Status must be success or error'
  ]
});
```

## 🧪 Run Examples

```bash
# Clone the repo and run examples
git clone <repo-url>
cd ai-checker
npm install
npm run example:common
```

## 🎓 TypeScript Support

Full TypeScript support with strict typing:

```typescript
import { isEmail, TypeDefinition } from 'ai-type-checker';

// All validators return Promise<boolean>
const result: boolean = await isEmail('test@example.com');

// Type definitions are fully typed
const pattern: TypeDefinition = {
  name: 'User',
  description: 'A user object',
  examples: [{ name: 'John', age: 30 }]
};
```

## 🚨 Error Handling

```typescript
import { isEmail } from 'ai-type-checker';

try {
  const result = await isEmail('test@example.com');
  console.log(result);
} catch (error) {
  console.error('OpenAI API key is required');
}
```

## 📚 Next Steps

- Read the [full documentation](README.md)
- Check out the [examples](examples/)
- Review [setup guide](SETUP.md)
  { status: 'success', data: [...] },
  {
    name: 'APIResponse',
    description: 'API response with status and data',
    constraints: ['Must have status', 'Must have data array']
  }
); // returns true if valid
```

## 🧪 Run Tests

```bash
npm test
```

## 📚 Full Documentation

See [README.md](README.md) for complete API documentation.

## 🔑 Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (optional, can also pass in config)

## ✨ That's it!

The AI analyzes your data and returns **`true`** when it matches the expected type! 🎉
