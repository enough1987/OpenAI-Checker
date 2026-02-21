# AI Type Checker - Setup Guide

## Installation

### Install from npm

```bash
npm install ai-type-checker
```

### Or install for development

```bash
git clone <repo-url>
cd ai-checker
npm install
```

## Environment Setup

### 1. Get OpenAI API Key

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Navigate to [API Keys](https://platform.openai.com/api-keys)
3. Create a new API key
4. Copy the API key

### 2. Configure API Key

#### Option A: Environment Variable

```bash
export OPENAI_API_KEY='sk-...your-key-here'
```

#### Option B: .env File

Create a `.env` file in your project root:

```env
OPENAI_API_KEY=sk-...your-key-here
```

Then load it in your code:

```typescript
import { config } from 'dotenv';
config();

import { isEmail } from 'ai-type-checker';

await isEmail('test@example.com');
```

#### Option C: Pass in Configuration

```typescript
import { isEmail } from 'ai-type-checker';

const result = await isEmail('test@example.com', {
  apiKey: 'sk-...your-key-here'
});
```

## Development Setup

### Build the Project

```bash
npm run build
```

### Run Tests

```bash
npm test
```

### Run Type Checking

```bash
npm run typecheck
```

### Run Linting

```bash
npm run lint

# Auto-fix issues
npm run lint:fix
```

### Run Examples

```bash
# Set API key first
export OPENAI_API_KEY='your-key'

# Run example
npm run example:common
```

## Project Structure

```
ai-checker/
├── src/
│   ├── index.ts           # Public API exports
│   ├── ai-checker.ts      # Core AI logic
│   ├── common-checkers.ts # Validator functions
│   └── types.ts           # TypeScript types
├── tests/
│   ├── ai-checker.test.ts
│   └── index.test.ts
├── examples/
│   └── common-checkers.ts
├── dist/                  # Compiled output
├── tsconfig.json          # TypeScript config
├── jest.config.js         # Jest config
└── package.json
```

## Configuration Options

### AICheckerConfig

```typescript
interface AICheckerConfig {
  apiKey?: string;        // OpenAI API key (default: env var)
  model?: string;         // AI model (default: 'gpt-3.5-turbo')
  maxTokens?: number;     // Max tokens (default: 150)
  temperature?: number;   // Temperature 0-1 (default: 0.1)
}
```

### Usage

```typescript
import { isEmail } from 'ai-type-checker';

const config = {
  apiKey: 'your-key',
  model: 'gpt-4',
  maxTokens: 200,
  temperature: 0.2
};

await isEmail('test@example.com', config);
```

## Available Scripts

```bash
npm run build          # Build for production
npm run test           # Run tests
npm run typecheck      # Type check all files
npm run lint           # Run ESLint
npm run lint:fix       # Auto-fix linting issues
npm run example:common # Run example
```

## TypeScript Configuration

The project uses strict TypeScript settings:

- ✅ `noImplicitAny: true`
- ✅ `strictNullChecks: true`
- ✅ `noUnusedLocals: true`
- ✅ `noImplicitReturns: true`
- ✅ No `any` types allowed

## Publishing

```bash
# Build first
npm run build

# Publish to npm
npm publish
```

## Troubleshooting

### API Key Not Found

```
Error: OpenAI API key is required
```

Solution: Set `OPENAI_API_KEY` environment variable or pass it in config.

### Rate Limit Errors

```
Error: Rate limit exceeded
```

Solution: Wait a moment and try again, or upgrade your OpenAI plan.

### Type Errors

Ensure you're using TypeScript 5.0+ and have all dependencies installed:

```bash
npm install
```

## Next Steps

- Read the [README](README.md) for API documentation
- Check out the [Quick Start Guide](QUICKSTART.md)
- Explore the [examples](examples/) directory
