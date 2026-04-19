interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function buildVisiblePages(page: number, totalPages: number) {
  const maxVisible = 4;

  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const start = Math.min(Math.max(1, page - 1), totalPages - (maxVisible - 1));
  return Array.from({ length: maxVisible }, (_, index) => start + index);
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = buildVisiblePages(page, totalPages);

  return (
    <nav className="pagination" aria-label="Paginação da lista de usuários">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Anterior
      </button>

      {pages.map((currentPage) => (
        <button
          key={currentPage}
          type="button"
          className={currentPage === page ? 'pagination__page--active' : ''}
          aria-current={currentPage === page ? 'page' : undefined}
          onClick={() => onChange(currentPage)}
        >
          {currentPage}
        </button>
      ))}

      <button type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Próxima
      </button>
    </nav>
  );
}
