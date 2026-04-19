import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SidebarSort } from './SidebarSort';

describe('SidebarSort', () => {
  it('renderiza opção ativa com direção e dispara seleção', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();

    render(
      <SidebarSort open sortField="name" sortDirection="asc" onSelect={onSelect} />
    );

    expect(screen.getByText('ORDENAR POR')).toBeInTheDocument();
    expect(screen.getByText('↑')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /e-mail/i }));
    expect(onSelect).toHaveBeenCalledWith('email');
  });
});
