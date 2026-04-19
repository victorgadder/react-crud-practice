import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import * as usersPageHook from './features/users/hooks/useUsersPage';

function createUsersPageMock() {
  return {
    users: [
      {
        id: '1',
        name: 'Giana Sandrini',
        email: 'giana@attornatus.com.br',
        cpf: '111.111.111-11',
        phone: '(43)99999-1111',
        phoneType: 'CELULAR' as const,
        createdAt: '2026-01-02T10:00:00.000Z'
      }
    ],
    loading: false,
    error: null,
    search: '',
    setSearch: vi.fn(),
    sorting: {
      sortField: null,
      sortDirection: null,
      cycleSort: vi.fn()
    },
    pagination: {
      page: 1,
      pageSize: 6,
      total: 1,
      totalPages: 1,
      setPage: vi.fn(),
      setPageSize: vi.fn()
    },
    sidebarOpen: false,
    setSidebarOpen: vi.fn(),
    selectedUser: null,
    modalOpen: false,
    saving: false,
    deletingUser: null,
    setDeletingUser: vi.fn(),
    contentShiftClass: 'app-shell__content',
    openCreateModal: vi.fn(),
    openEditModal: vi.fn(),
    handleSave: vi.fn(),
    handleDeleteConfirmed: vi.fn(),
    closeModal: vi.fn()
  };
}

describe('App', () => {
  it('renderiza a tela principal e abre o modal ao clicar no botão de adicionar', async () => {
    const user = userEvent.setup();
    const usersPageMock = createUsersPageMock();

    vi.spyOn(usersPageHook, 'useUsersPage').mockReturnValue(usersPageMock);

    render(<App />);

    expect(screen.getByText('Usuários cadastrados')).toBeInTheDocument();
    expect(screen.getByText('Giana Sandrini')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Adicionar usuário' }));
    expect(usersPageMock.openCreateModal).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /abrir opções de ordenação/i }));
    expect(usersPageMock.setSidebarOpen).toHaveBeenCalled();
  });
});
