interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm
}: ConfirmDialogProps) {
  return (
    <div className="modal-backdrop" role="presentation">
      <div className="modal modal--small modal--confirm" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
        <div className="modal__header">
          <h2 id="confirm-title">{title}</h2>
        </div>

        <p className="modal__description">{description}</p>

        <div className="modal__footer modal__footer--inline">
          <button type="button" className="button button--primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button type="button" className="button button--ghost" onClick={onCancel}>
            Não
          </button>
        </div>
      </div>
    </div>
  );
}
