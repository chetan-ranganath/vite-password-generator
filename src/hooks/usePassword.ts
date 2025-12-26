import { useState, useCallback, useEffect } from 'react';
import { generatePassword, type PasswordOptions } from '../utils/passwordGenerator';

/**
 * Custom hook for managing password generation and options
 * 
 * @returns Password state and control functions
 * 
 * @example
 * ```tsx
 * const {
 *   password,
 *   options,
 *   setLength,
 *   toggleNumbers,
 *   toggleSpecial,
 *   toggleMixed,
 *   refreshPassword
 * } = usePassword();
 * ```
 */
export function usePassword() {
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeNumbers: true,
    includeSpecial: true,
    includeMixed: true,
  });

  const [password, setPassword] = useState<string>('');

  // Generate password whenever options change
  useEffect(() => {
    setPassword(generatePassword(options));
  }, [options]);

  const setLength = useCallback((length: number) => {
    setOptions(prev => ({ ...prev, length }));
  }, []);

  const toggleNumbers = useCallback(() => {
    setOptions(prev => ({ ...prev, includeNumbers: !prev.includeNumbers }));
  }, []);

  const toggleSpecial = useCallback(() => {
    setOptions(prev => ({ ...prev, includeSpecial: !prev.includeSpecial }));
  }, []);

  const toggleMixed = useCallback(() => {
    setOptions(prev => ({ ...prev, includeMixed: !prev.includeMixed }));
  }, []);

  const refreshPassword = useCallback(() => {
    setPassword(generatePassword(options));
  }, [options]);

  return {
    password,
    options,
    setLength,
    toggleNumbers,
    toggleSpecial,
    toggleMixed,
    refreshPassword,
  };
}
