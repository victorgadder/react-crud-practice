import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { User, UserFormValues } from '../types/user';
import { formatCpf, formatPhone } from '../utils/formatters';
import { isValidCpf, isValidEmail, isValidPhone } from '../utils/validators';
import { ConfirmDialog } from './ConfirmDialog';

interface UserFormModalProps {
  user: User | null;
  saving: boolean;
  onClose: () => void;
  onSave: (values: UserFormValues, userId?: string) => Promise<void>;
}

function createInitialValues(user: User | null): UserFormValues {
  return {
    name: user?.name ?? '',
    email: user?.email ?? '',
    cpf: user?.cpf ?? '',
    phone: user?.phone ?? '',
    phoneType: user?.phoneType ?? 'CELULAR'
  };
}

export function UserFormModal({ user, saving, onClose, onSave }: UserFormModalProps) {
  const [values, setValues] = useState<UserFormValues>(() => createInitialValues(user));
  const [touched, setTouched] = useState<Record<keyof UserFormValues, boolean>>({
    name: false,
    email: false,
    cpf: false,
    phone: false,
    phoneType: false
  });
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    setValues(createInitialValues(user));
    setTouched({
      name: false,
      email: false,
      cpf: false,
      phone: false,
      phoneType: false
    });
  }, [user]);

  const errors = useMemo(
    () => ({
      name: values.name.trim() ? '' : 'Informe o nome completo.',
      email: !values.email.trim()
        ? 'Informe o e-mail.'
        : !isValidEmail(values.email)
          ? 'Informe um e-mail válido.'
          : '',
      cpf: !values.cpf.trim() || !isValidCpf(values.cpf) ? 'Informe um CPF válido.' : '',
      phone: !values.phone.trim() || !isValidPhone(values.phone) ? 'Informe um telefone válido.' : '',
      phoneType: ''
    }),
    [values]
  );

  const isDirty = useMemo(() => {
    const initialValues = createInitialValues(user);
    return JSON.stringify(initialValues) !== JSON.stringify(values);
  }, [user, values]);

  const isValid = Object.values(errors).every((value) => !value);

  function updateField<Key extends keyof UserFormValues>(field: Key, value: UserFormValues[Key]) {
    setValues((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setTouched({
      name: true,
      email: true,
      cpf: true,
      phone: true,
      phoneType: true
    });

    if (!isValid) {
      return;
    }

    await onSave(values, user?.id);
  }

  function handleRequestClose() {
    if (isDirty) {
      setShowCancelConfirm(true);
      return;
    }

    onClose();
  }

  const modeLabel = user ? 'Editar usuário' : 'Adicionar novo usuário';

  return (
    <>
      <div className="modal-backdrop" role="presentation">
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="user-modal-title">
          <div className="modal__header">
            <h2 id="user-modal-title">{modeLabel}</h2>
            <button
              type="button"
              className="modal__close"
              title="Fechar e cancelar"
              aria-label="Fechar e cancelar"
              onClick={handleRequestClose}
            >
              ×
            </button>
          </div>

          <form className="user-form" onSubmit={handleSubmit}>
            <div className="field">
              <input
                value={values.email}
                onBlur={() => setTouched((current) => ({ ...current, email: true }))}
                onChange={(event) => updateField('email', event.target.value)}
                placeholder="Usuário (e-mail) *"
              />
              {touched.email && errors.email ? <span className="field__error">{errors.email}</span> : null}
            </div>

            <div className="field">
              <input
                value={values.name}
                onBlur={() => setTouched((current) => ({ ...current, name: true }))}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="Nome completo *"
              />
              {touched.name && errors.name ? <span className="field__error">{errors.name}</span> : null}
            </div>

            <div className="user-form__grid">
              <div className="field">
                <input
                  value={values.cpf}
                  onBlur={() => setTouched((current) => ({ ...current, cpf: true }))}
                  onChange={(event) => updateField('cpf', formatCpf(event.target.value))}
                  placeholder="CPF *"
                />
                {touched.cpf && errors.cpf ? <span className="field__error">{errors.cpf}</span> : null}
              </div>

              <div className="field">
                <input
                  value={values.phone}
                  onBlur={() => setTouched((current) => ({ ...current, phone: true }))}
                  onChange={(event) => updateField('phone', formatPhone(event.target.value))}
                  placeholder="Número do telefone *"
                />
                {touched.phone && errors.phone ? <span className="field__error">{errors.phone}</span> : null}
              </div>

              <div className="field">
                <select
                  value={values.phoneType}
                  onChange={(event) => updateField('phoneType', event.target.value as UserFormValues['phoneType'])}
                >
                  <option value="CELULAR">CELULAR</option>
                  <option value="FIXO">FIXO</option>
                  <option value="COMERCIAL">COMERCIAL</option>
                  <option value="RESIDENCIAL">RESIDENCIAL</option>
                </select>
              </div>
            </div>

            <p className="modal__hint">O usuário receberá uma senha provisória para acesso ao sistema.</p>

            <div className="modal__footer">
              <button type="submit" className="button button--primary" disabled={!isValid || saving}>
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showCancelConfirm ? (
        <ConfirmDialog
          title="Cancelar edição"
          description={
            user
              ? 'Deseja realmente cancelar a edição deste usuário?'
              : 'Deseja realmente cancelar a adição do novo usuário?'
          }
          confirmLabel="Cancelar"
          onConfirm={onClose}
          onCancel={() => setShowCancelConfirm(false)}
        />
      ) : null}
    </>
  );
}
