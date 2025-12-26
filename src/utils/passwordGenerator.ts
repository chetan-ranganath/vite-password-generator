// Character sets for password generation
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?';

/**
 * Password generation options
 */
export interface PasswordOptions {
  length: number;
  includeNumbers: boolean;
  includeSpecial: boolean;
  includeMixed: boolean;
}

/**
 * Generates a cryptographically secure random integer between 0 and max (exclusive)
 * Uses the Web Crypto API for secure random number generation
 * 
 * @param max - Upper bound (exclusive)
 * @returns A cryptographically secure random integer
 */
function getSecureRandomInt(max: number): number {
  const randomBuffer = new Uint32Array(1);
  crypto.getRandomValues(randomBuffer);
  return randomBuffer[0] % max;
}

/**
 * Shuffles an array using Fisher-Yates algorithm with cryptographic randomness
 * 
 * @param array - Array to shuffle
 * @returns A new shuffled array
 */
function secureShuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generates a cryptographically secure password based on the provided options
 * 
 * The function ensures that at least one character from each selected category
 * is included in the password, then shuffles the result for randomness.
 * 
 * @param options - Password generation options
 * @returns A cryptographically secure random password
 * 
 * @example
 * ```typescript
 * const password = generatePassword({
 *   length: 16,
 *   includeNumbers: true,
 *   includeSpecial: true,
 *   includeMixed: true
 * });
 * ```
 */
export function generatePassword(options: PasswordOptions): string {
  const { length, includeNumbers, includeSpecial, includeMixed } = options;

  // Build character pool - always includes lowercase
  let charPool = LOWERCASE;
  const requiredChars: string[] = [];

  // Ensure at least one lowercase character
  requiredChars.push(LOWERCASE[getSecureRandomInt(LOWERCASE.length)]);

  // Add uppercase if mixed case is enabled
  if (includeMixed) {
    charPool += UPPERCASE;
    requiredChars.push(UPPERCASE[getSecureRandomInt(UPPERCASE.length)]);
  }

  // Add numbers if enabled
  if (includeNumbers) {
    charPool += NUMBERS;
    requiredChars.push(NUMBERS[getSecureRandomInt(NUMBERS.length)]);
  }

  // Add special characters if enabled
  if (includeSpecial) {
    charPool += SPECIAL;
    requiredChars.push(SPECIAL[getSecureRandomInt(SPECIAL.length)]);
  }

  // Generate remaining random characters
  const remainingLength = Math.max(0, length - requiredChars.length);
  const passwordChars = [...requiredChars];

  for (let i = 0; i < remainingLength; i++) {
    passwordChars.push(charPool[getSecureRandomInt(charPool.length)]);
  }

  // Shuffle to randomize position of required characters
  const shuffledPassword = secureShuffleArray(passwordChars);

  return shuffledPassword.join('');
}
