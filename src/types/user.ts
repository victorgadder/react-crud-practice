export type PhoneType = 'CELULAR' | 'FIXO' | 'COMERCIAL' | 'RESIDENCIAL';

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  phoneType: PhoneType;
  createdAt: string;
}

export interface UserFormValues {
  name: string;
  email: string;
  cpf: string;
  phone: string;
  phoneType: PhoneType;
}

export type SortField = 'name' | 'email' | null;
export type SortDirection = 'asc' | 'desc' | null;

export interface UsersQuery {
  search: string;
  page: number;
  pageSize: number;
  sortField: SortField;
  sortDirection: SortDirection;
}

export interface PaginatedUsers {
  items: User[];
  total: number;
  totalPages: number;
}
