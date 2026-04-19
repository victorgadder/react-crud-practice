import { initialUsers } from '../data/mockUsers';
import type { PaginatedUsers, User, UserFormValues, UsersQuery } from '../types/user';

const STORAGE_KEY = 'react-crud-practice:users';
const STORAGE_VERSION_KEY = 'react-crud-practice:users-version';
const STORAGE_VERSION = '2';
const NETWORK_DELAY_MS = 350;

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function readUsers() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const storedVersion = window.localStorage.getItem(STORAGE_VERSION_KEY);

  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
    window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
    return [...initialUsers];
  }

  try {
    const parsedUsers = JSON.parse(raw) as User[];

    if (!Array.isArray(parsedUsers) || parsedUsers.length === 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
      window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
      return [...initialUsers];
    }

    if (storedVersion === STORAGE_VERSION) {
      return parsedUsers;
    }

    const mergedUsers = [...parsedUsers];
    const existingIds = new Set(parsedUsers.map((user) => user.id));

    for (const initialUser of initialUsers) {
      if (!existingIds.has(initialUser.id)) {
        mergedUsers.push(initialUser);
      }
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedUsers));
    window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);

    return mergedUsers.sort((left, right) => left.createdAt.localeCompare(right.createdAt));
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
    window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
    return [...initialUsers];
  }
}

function saveUsers(users: User[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
}

export async function fetchUsers(query: UsersQuery): Promise<PaginatedUsers> {
  await wait(NETWORK_DELAY_MS);

  const normalizedSearch = query.search.trim().toLowerCase();
  let users = readUsers();

  if (normalizedSearch) {
    users = users.filter((user) => user.name.toLowerCase().includes(normalizedSearch));
  }

  if (query.sortField && query.sortDirection) {
    const field = query.sortField;
    const direction = query.sortDirection === 'asc' ? 1 : -1;

    users = [...users].sort((left, right) => left[field].localeCompare(right[field], 'pt-BR') * direction);
  } else {
    users = [...users].sort((left, right) => left.createdAt.localeCompare(right.createdAt));
  }

  const total = users.length;
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const currentPage = Math.min(query.page, totalPages);
  const start = (currentPage - 1) * query.pageSize;
  const end = start + query.pageSize;

  return {
    items: users.slice(start, end),
    total,
    totalPages
  };
}

export async function saveUser(payload: UserFormValues, userId?: string) {
  await wait(NETWORK_DELAY_MS);

  const users = readUsers();

  if (userId) {
    const nextUsers = users.map((user) => (user.id === userId ? { ...user, ...payload } : user));
    saveUsers(nextUsers);
    return;
  }

  const nextUser: User = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };

  saveUsers([nextUser, ...users]);
}

export async function deleteUser(userId: string) {
  await wait(220);
  const users = readUsers();
  saveUsers(users.filter((user) => user.id !== userId));
}
