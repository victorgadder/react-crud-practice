interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onToggleSidebar: () => void;
}

export function Header({ search, onSearchChange, onToggleSidebar }: HeaderProps) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-button topbar__menu"
        aria-label="Abrir opções de ordenação"
        onClick={onToggleSidebar}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <div className="topbar__title">USUÁRIOS</div>

      <label className="search-field" aria-label="Pesquisar usuário por nome">
        <span className="search-field__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-4.2-4.2" />
          </svg>
        </span>
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Pesquisar..."
        />
      </label>
    </header>
  );
}
