import { config } from 'dotenv';
import { createCustomChecker } from '../src/index';

// Load environment variables from .env file
config();

async function customCheckerExample() {
  console.log('=== Custom Checker Example ===\n');

  // Create a custom IP address validator
  const isIPAddress = createCustomChecker({
    name: 'IPAddress',
    description: 'A valid IPv4 or IPv6 address',
    examples: ['192.168.1.1', '2001:0db8:85a3:0000:0000:8a2e:0370:7334'],
    constraints: ['Must be a valid IPv4 or IPv6 format'],
  });

  console.log('IP Address Validation:');
  console.log('  192.168.1.1:', await isIPAddress('192.168.1.1'));
  console.log('  2001:0db8:85a3::8a2e:0370:7334:', await isIPAddress('2001:0db8:85a3::8a2e:0370:7334'));
  console.log('  invalid-ip:', await isIPAddress('invalid-ip'));
  console.log();

  // Create a custom color validator
  const isHexColor = createCustomChecker({
    name: 'HexColor',
    description: 'A valid hexadecimal color code',
    examples: ['#FF5733', '#00FF00', '#123ABC'],
    constraints: ['Must start with #', 'Followed by 6 hexadecimal characters'],
  });

  console.log('Hex Color Validation:');
  console.log('  #FF5733:', await isHexColor('#FF5733'));
  console.log('  #00FF00:', await isHexColor('#00FF00'));
  console.log('  invalid:', await isHexColor('invalid'));
  console.log();

  // Create a custom username validator
  const isUsername = createCustomChecker({
    name: 'Username',
    description: 'A valid username for our platform',
    constraints: [
      '3-20 characters long',
      'Only alphanumeric and underscores',
      'Cannot start with a number',
    ],
    examples: ['john_doe', 'alice123', 'bob_smith_42'],
  });

  console.log('Username Validation:');
  console.log('  john_doe:', await isUsername('john_doe'));
  console.log('  alice123:', await isUsername('alice123'));
  console.log('  1invalid:', await isUsername('1invalid'));
  console.log('  ab:', await isUsername('ab'));
  console.log();

  // Create a custom password strength validator
  const isStrongPassword = createCustomChecker({
    name: 'StrongPassword',
    description: 'A strong password',
    constraints: [
      'At least 8 characters',
      'Contains uppercase and lowercase letters',
      'Contains at least one number',
      'Contains at least one special character',
    ],
  });

  console.log('Strong Password Validation:');
  console.log('  MyP@ssw0rd:', await isStrongPassword('MyP@ssw0rd'));
  console.log('  weak:', await isStrongPassword('weak'));
  console.log();

  // Create a custom social security number validator (US format)
  const isSSN = createCustomChecker({
    name: 'SSN',
    description: 'A valid US Social Security Number',
    examples: ['123-45-6789', '987-65-4321'],
    constraints: ['Format: XXX-XX-XXXX', '9 digits separated by hyphens'],
  });

  console.log('SSN Validation:');
  console.log('  123-45-6789:', await isSSN('123-45-6789'));
  console.log('  12-345-6789:', await isSSN('12-345-6789'));
  console.log();

  console.log('✅ All custom checker examples completed!');
}

customCheckerExample().catch(console.error);
