import type { SortDirection, SortField } from '../types/user';

interface SidebarSortProps {
  open: boolean;
  sortField: SortField;
  sortDirection: SortDirection;
  onSelect: (field: 'name' | 'email') => void;
}

function directionIcon(direction: SortDirection) {
  if (direction === 'asc') {
    return <span className="sort-panel__arrow sort-panel__arrow--asc">↑</span>;
  }

  if (direction === 'desc') {
    return <span className="sort-panel__arrow sort-panel__arrow--desc">↓</span>;
  }

  return null;
}

export function SidebarSort({ open, sortField, sortDirection, onSelect }: SidebarSortProps) {
  return (
    <aside className={`sort-panel ${open ? 'sort-panel--open' : ''}`} aria-hidden={!open}>
      <div className="sort-panel__content">
        <div className="sort-panel__title">ORDENAR POR</div>

        <button
          type="button"
          className={`sort-panel__option ${sortField === 'name' ? 'sort-panel__option--active' : ''}`}
          onClick={() => onSelect('name')}
        >
          <span>Ordem alfabética</span>
          {sortField === 'name' ? directionIcon(sortDirection) : null}
        </button>

        <button
          type="button"
          className={`sort-panel__option ${sortField === 'email' ? 'sort-panel__option--active' : ''}`}
          onClick={() => onSelect('email')}
        >
          <span>E-mail</span>
          {sortField === 'email' ? directionIcon(sortDirection) : null}
        </button>
      </div>
    </aside>
  );
}
