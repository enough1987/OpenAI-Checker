import { config } from 'dotenv';
import { isEmail, isURL, isPhoneNumber, isUUID, isDate } from '../src/index';

// Load environment variables from .env file
config();

async function commonCheckersExample() {
  console.log('=== Common Type Checkers Example ===\n');

  // Test email validation
  console.log('Email Validation:');
  console.log('  john@example.com:', await isEmail('john@example.com'));
  console.log('  invalid-email:', await isEmail('invalid-email'));
  console.log();

  // Test URL validation
  console.log('URL Validation:');
  console.log('  https://example.com:', await isURL('https://example.com'));
  console.log('  not-a-url:', await isURL('not-a-url'));
  console.log();

  // Test phone number validation
  console.log('Phone Number Validation:');
  console.log('  +1-555-123-4567:', await isPhoneNumber('+1-555-123-4567'));
  console.log('  555-1234:', await isPhoneNumber('555-1234'));
  console.log();

  // Test UUID validation
  console.log('UUID Validation:');
  const uuid = '550e8400-e29b-41d4-a716-446655440000';
  console.log(`  ${uuid}:`, await isUUID(uuid));
  console.log('  not-a-uuid:', await isUUID('not-a-uuid'));
  console.log();

  // Test date validation
  console.log('Date Validation:');
  console.log('  2024-01-01:', await isDate('2024-01-01'));
  console.log('  01/15/2024:', await isDate('01/15/2024'));
  console.log();

  console.log('All common checker tests completed!');
}

commonCheckersExample().catch(console.error);
