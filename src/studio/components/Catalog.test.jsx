import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Catalog } from './Catalog';

describe('studio Catalog', () => {
  it('renders elements and filters them with search', async () => {
    const user = userEvent.setup();
    render(<Catalog onAddItem={vi.fn()} onDragStart={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'ELEMENTS' })).toBeInTheDocument();
    expect(screen.getByText('16 items')).toBeInTheDocument();

    await user.type(
      screen.getByPlaceholderText('Search furniture, doors...'),
      'Sofa'
    );

    expect(screen.getByText('1 items')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sofa' })).toBeInTheDocument();
  });

  it('filters elements by category', async () => {
    const user = userEvent.setup();
    render(<Catalog onAddItem={vi.fn()} onDragStart={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Bedroom' }));

    expect(screen.getByText('4 items')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bed' })).toBeInTheDocument();
  });

  it('places a selected catalog item on the canvas', async () => {
    const user = userEvent.setup();
    const onAddItem = vi.fn();
    render(<Catalog onAddItem={onAddItem} onDragStart={vi.fn()} />);

    await user.click(screen.getByRole('heading', { name: 'Sofa' }));

    expect(onAddItem).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'sofa', name: 'Sofa' }),
      320,
      220
    );
  });

  it('shows feedback when no elements match a search', async () => {
    const user = userEvent.setup();
    render(<Catalog onAddItem={vi.fn()} onDragStart={vi.fn()} />);

    await user.type(
      screen.getByPlaceholderText('Search furniture, doors...'),
      'not-a-real-element'
    );

    expect(
      screen.getByText('No elements found for "not-a-real-element"')
    ).toBeInTheDocument();
  });
});
