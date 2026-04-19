import { describe, expect, it } from 'vitest';
import { formatCpf, formatPhone, onlyDigits } from './formatters';
import { isValidCpf, isValidEmail, isValidPhone } from './validators';

describe('formatters e validators', () => {
  it('mantém apenas dígitos quando necessário', () => {
    expect(onlyDigits('(11)98888-7777')).toBe('11988887777');
  });

  it('aplica máscara de CPF', () => {
    expect(formatCpf('12345678901')).toBe('123.456.789-01');
  });

  it('aplica máscara de telefone', () => {
    expect(formatPhone('11988887777')).toBe('(11)98888-7777');
  });

  it('valida e-mail corretamente', () => {
    expect(isValidEmail('giana@attornatus.com.br')).toBe(true);
    expect(isValidEmail('giana@attornatus')).toBe(false);
  });

  it('valida CPF e telefone pelo formato esperado', () => {
    expect(isValidCpf('123.456.789-01')).toBe(true);
    expect(isValidCpf('123')).toBe(false);
    expect(isValidPhone('(11)98888-7777')).toBe(true);
    expect(isValidPhone('9999')).toBe(false);
  });
});
