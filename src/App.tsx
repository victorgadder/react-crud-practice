import { ConfirmDialog } from './components/ConfirmDialog';
import { Header } from './components/Header';
import { Pagination } from './components/Pagination';
import { SidebarSort } from './components/SidebarSort';
import { UserCard } from './components/UserCard';
import { UserFormModal } from './components/UserFormModal';
import { useUsersPage } from './features/users/hooks/useUsersPage';
import './styles/app.css';

function App() {
  const usersPage = useUsersPage();

  return (
    <div className="app-shell">
      <Header
        search={usersPage.search}
        onSearchChange={usersPage.setSearch}
        onToggleSidebar={() => usersPage.setSidebarOpen((current) => !current)}
      />

      <div className="app-shell__body">
        <SidebarSort
          open={usersPage.sidebarOpen}
          sortField={usersPage.sorting.sortField}
          sortDirection={usersPage.sorting.sortDirection}
          onSelect={usersPage.sorting.cycleSort}
        />

        {usersPage.sidebarOpen ? (
          <button
            type="button"
            className="app-shell__overlay"
            aria-label="Fechar painel de ordenação"
            onClick={() => usersPage.setSidebarOpen(false)}
          />
        ) : null}

        <main className={usersPage.contentShiftClass}>
          <section className="users-section">
            <h1>Usuários cadastrados</h1>

            {usersPage.loading ? <div className="feedback-card">Carregando usuários...</div> : null}
            {usersPage.error ? <div className="feedback-card feedback-card--error">{usersPage.error}</div> : null}

            {!usersPage.loading && !usersPage.error ? (
              <>
                <div className="users-list">
                  {usersPage.users.map((user, index) => (
                    <div key={user.id} className="users-list__item" style={{ animationDelay: `${index * 45}ms` }}>
                      <UserCard user={user} onEdit={usersPage.openEditModal} onDelete={usersPage.setDeletingUser} />
                    </div>
                  ))}
                </div>

                <Pagination
                  page={usersPage.pagination.page}
                  totalPages={usersPage.pagination.totalPages}
                  onChange={usersPage.pagination.setPage}
                />
              </>
            ) : null}
          </section>
        </main>
      </div>

      <button
        type="button"
        className="floating-action-button"
        onClick={usersPage.openCreateModal}
        aria-label="Adicionar usuário"
      >
        +
      </button>

      {usersPage.modalOpen ? (
        <UserFormModal
          user={usersPage.selectedUser}
          saving={usersPage.saving}
          onClose={usersPage.closeModal}
          onSave={usersPage.handleSave}
        />
      ) : null}

      {usersPage.deletingUser ? (
        <ConfirmDialog
          title="Deseja apagar o usuário?"
          description={`Essa ação vai remover ${usersPage.deletingUser.name} da lista.`}
          confirmLabel="Sim"
          onConfirm={() => void usersPage.handleDeleteConfirmed()}
          onCancel={() => usersPage.setDeletingUser(null)}
        />
      ) : null}
    </div>
  );
}

export default App;
