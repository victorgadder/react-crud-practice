import { onlyDigits } from './formatters';

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidCpf(value: string) {
  return onlyDigits(value).length === 11;
}

export function isValidPhone(value: string) {
  return onlyDigits(value).length === 11;
}
