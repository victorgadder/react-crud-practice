import { beforeEach, describe, expect, it, vi } from 'vitest';
import { deleteUser, fetchUsers, saveUser } from './usersService';

describe('usersService', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('carrega usuários paginados', async () => {
    const result = await fetchUsers({
      search: '',
      page: 1,
      pageSize: 5,
      sortField: null,
      sortDirection: null
    });

    expect(result.items).toHaveLength(5);
    expect(result.total).toBeGreaterThan(5);
  });

  it('salva um novo usuário no mock', async () => {
    await saveUser({
      name: 'Novo Usuário',
      email: 'novo.usuario@attornatus.com.br',
      cpf: '123.123.123-12',
      phone: '(11)98888-7777',
      phoneType: 'CELULAR'
    });

    const result = await fetchUsers({
      search: 'Novo',
      page: 1,
      pageSize: 10,
      sortField: null,
      sortDirection: null
    });

    expect(result.items[0]?.name).toBe('Novo Usuário');
  });

  it('remove um usuário do mock', async () => {
    const firstLoad = await fetchUsers({
      search: '',
      page: 1,
      pageSize: 10,
      sortField: null,
      sortDirection: null
    });

    await deleteUser(firstLoad.items[0].id);

    const secondLoad = await fetchUsers({
      search: '',
      page: 1,
      pageSize: 20,
      sortField: null,
      sortDirection: null
    });

    expect(secondLoad.items.some((user) => user.id === firstLoad.items[0].id)).toBe(false);
  });
});
