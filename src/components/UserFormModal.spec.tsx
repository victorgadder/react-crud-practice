import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UserFormModal } from './UserFormModal';

describe('UserFormModal', () => {
  afterEach(() => {
    cleanup();
  });

  it('aplica máscaras e habilita salvar quando o formulário fica válido', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn().mockResolvedValue(undefined);

    render(<UserFormModal user={null} saving={false} onClose={vi.fn()} onSave={onSave} />);

    const saveButton = screen.getByRole('button', { name: 'Salvar' });
    expect(saveButton).toBeDisabled();

    await user.type(screen.getByPlaceholderText('Usuário (e-mail) *'), 'novo.usuario@attornatus.com.br');
    await user.type(screen.getByPlaceholderText('Nome completo *'), 'Novo Usuário');
    await user.type(screen.getByPlaceholderText('CPF *'), '12345678901');
    await user.type(screen.getByPlaceholderText('Número do telefone *'), '11988887777');

    expect(screen.getByPlaceholderText('CPF *')).toHaveValue('123.456.789-01');
    expect(screen.getByPlaceholderText('Número do telefone *')).toHaveValue('(11)98888-7777');
    expect(saveButton).toBeEnabled();

    await user.click(saveButton);

    expect(onSave).toHaveBeenCalledWith(
      {
        email: 'novo.usuario@attornatus.com.br',
        name: 'Novo Usuário',
        cpf: '123.456.789-01',
        phone: '(11)98888-7777',
        phoneType: 'CELULAR'
      },
      undefined
    );
  });

  it('mostra confirmação ao tentar fechar com alterações pendentes', async () => {
    const user = userEvent.setup();

    render(<UserFormModal user={null} saving={false} onClose={vi.fn()} onSave={vi.fn().mockResolvedValue(undefined)} />);

    await user.type(screen.getByPlaceholderText('Nome completo *'), 'Teste');
    await user.click(screen.getByTitle('Fechar e cancelar'));

    expect(screen.getByText('Cancelar edição')).toBeInTheDocument();
  });
});
