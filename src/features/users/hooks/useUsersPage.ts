import { useEffect, useMemo, useState } from 'react';
import { useUsers } from '../../../hooks/useUsers';
import type { User, UserFormValues } from '../../../types/user';

const PAGE_SIZE_MIN = 4;
const PAGE_LAYOUT_OFFSET = 250;
const ESTIMATED_ROW_HEIGHT = 84;

function calculatePageSize(viewportHeight: number) {
  const availableHeight = viewportHeight - PAGE_LAYOUT_OFFSET;
  return Math.max(PAGE_SIZE_MIN, Math.floor(availableHeight / ESTIMATED_ROW_HEIGHT));
}

export function useUsersPage() {
  const { users, loading, error, search, setSearch, sorting, pagination, save, remove } = useUsers();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const contentShiftClass = useMemo(
    () => (sidebarOpen ? 'app-shell__content app-shell__content--shifted' : 'app-shell__content'),
    [sidebarOpen]
  );

  useEffect(() => {
    function updatePageSize() {
      const nextPageSize = calculatePageSize(window.innerHeight);

      pagination.setPageSize((currentPageSize) => (currentPageSize === nextPageSize ? currentPageSize : nextPageSize));
    }

    updatePageSize();
    window.addEventListener('resize', updatePageSize);

    return () => window.removeEventListener('resize', updatePageSize);
  }, [pagination]);

  function openCreateModal() {
    setSelectedUser(null);
    setModalOpen(true);
  }

  function openEditModal(user: User) {
    setSelectedUser(user);
    setModalOpen(true);
  }

  async function handleSave(values: UserFormValues, userId?: string) {
    setSaving(true);

    try {
      await save(values, userId);
      setModalOpen(false);
      setSelectedUser(null);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteConfirmed() {
    if (!deletingUser) {
      return;
    }

    await remove(deletingUser.id);
    setDeletingUser(null);
  }

  return {
    users,
    loading,
    error,
    search,
    setSearch,
    sorting,
    pagination,
    sidebarOpen,
    setSidebarOpen,
    selectedUser,
    modalOpen,
    saving,
    deletingUser,
    setDeletingUser,
    contentShiftClass,
    openCreateModal,
    openEditModal,
    handleSave,
    handleDeleteConfirmed,
    closeModal() {
      setModalOpen(false);
      setSelectedUser(null);
    }
  };
}
