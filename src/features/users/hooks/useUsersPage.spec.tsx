import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as usersHook from '../../../hooks/useUsers';
import { useUsersPage } from './useUsersPage';

describe('useUsersPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('abre modal de criação e ajusta page size com base na altura da tela', async () => {
    const setPageSize = vi.fn();

    vi.spyOn(usersHook, 'useUsers').mockReturnValue({
      users: [],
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
        total: 0,
        totalPages: 1,
        setPage: vi.fn(),
        setPageSize
      },
      save: vi.fn(),
      remove: vi.fn(),
      reload: vi.fn()
    });

    vi.stubGlobal('innerHeight', 980);

    const { result } = renderHook(() => useUsersPage());

    await waitFor(() => {
      expect(setPageSize).toHaveBeenCalled();
    });

    act(() => {
      result.current.openCreateModal();
    });

    expect(result.current.modalOpen).toBe(true);
    expect(result.current.selectedUser).toBe(null);
  });
});
