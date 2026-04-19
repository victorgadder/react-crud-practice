import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  afterEach(() => {
    cleanup();
  });

  it('renderiza a página atual com destaque e dispara troca de página', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<Pagination page={3} totalPages={8} onChange={onChange} />);

    const activeButton = screen.getByRole('button', { name: '3' });
    expect(activeButton.className).toContain('pagination__page--active');

    await user.click(screen.getByRole('button', { name: 'Próxima' }));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('desabilita o botão anterior na primeira página', () => {
    render(<Pagination page={1} totalPages={3} onChange={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled();
  });
});
