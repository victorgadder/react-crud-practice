import { useCallback, useEffect, useMemo, useState } from 'react';
import { deleteUser, fetchUsers, saveUser } from '../services/usersService';
import type { PaginatedUsers, SortDirection, SortField, UserFormValues } from '../types/user';
import { useDebouncedValue } from './useDebouncedValue';

const EMPTY_RESULT: PaginatedUsers = {
  items: [],
  total: 0,
  totalPages: 1
};

export function useUsers() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [result, setResult] = useState<PaginatedUsers>(EMPTY_RESULT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebouncedValue(search, 300);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const nextResult = await fetchUsers({
        search: debouncedSearch,
        page,
        pageSize,
        sortField,
        sortDirection
      });

      setResult(nextResult);

      if (page > nextResult.totalPages) {
        setPage(nextResult.totalPages);
      }
    } catch {
      setError('Não foi possível carregar os usuários.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page, pageSize, sortDirection, sortField]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortDirection, sortField]);

  const cycleSort = useCallback(
    (field: Exclude<SortField, null>) => {
      setPage(1);

      if (sortField !== field) {
        setSortField(field);
        setSortDirection('asc');
        return;
      }

      if (sortDirection === 'asc') {
        setSortDirection('desc');
        return;
      }

      if (sortDirection === 'desc') {
        setSortField(null);
        setSortDirection(null);
        return;
      }

      setSortDirection('asc');
    },
    [sortDirection, sortField]
  );

  const save = useCallback(
    async (values: UserFormValues, userId?: string) => {
      await saveUser(values, userId);
      await loadUsers();
    },
    [loadUsers]
  );

  const remove = useCallback(
    async (userId: string) => {
      await deleteUser(userId);
      await loadUsers();
    },
    [loadUsers]
  );

  const pagination = useMemo(
    () => ({
      page,
      pageSize,
      total: result.total,
      totalPages: result.totalPages,
      setPage,
      setPageSize
    }),
    [page, pageSize, result.total, result.totalPages]
  );

  return {
    users: result.items,
    loading,
    error,
    search,
    setSearch,
    sorting: {
      sortField,
      sortDirection,
      cycleSort
    },
    pagination,
    save,
    remove,
    reload: loadUsers
  };
}
