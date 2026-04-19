import type { User } from '../types/user';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  return (
    <article className="user-card">
      <div className="user-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="3.25" />
          <path d="M5.5 19c.9-3.1 3.3-4.7 6.5-4.7S17.6 15.9 18.5 19" />
        </svg>
      </div>

      <div className="user-card__content">
        <strong>{user.name}</strong>
        <span>{user.email}</span>
      </div>

      <div className="user-card__actions">
        <button
          type="button"
          className="icon-button icon-button--edit"
          aria-label={`Editar ${user.name}`}
          onClick={() => onEdit(user)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 19l3.6-.8L18 8.8l-2.8-2.8-9.4 9.4L5 19Z" />
            <path d="M13.8 6.2l2.8 2.8" />
          </svg>
        </button>
        <button
          type="button"
          className="icon-button icon-button--delete"
          aria-label={`Excluir ${user.name}`}
          onClick={() => onDelete(user)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 7V5.8c0-.5.4-.8.8-.8h6.4c.4 0 .8.3.8.8V7" />
            <path d="M5 7h14" />
            <path d="M7 7l.8 11.2c0 .5.4.8.8.8h6.8c.4 0 .8-.3.8-.8L17 7" />
            <path d="M10 10.2v5.6M14 10.2v5.6" />
          </svg>
        </button>
      </div>
    </article>
  );
}
