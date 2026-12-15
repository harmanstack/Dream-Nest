import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import FurnitureExplorer from './FurnitureExplorer';

function renderFurnitureExplorer() {
  return render(
    <MemoryRouter>
      <FurnitureExplorer />
    </MemoryRouter>
  );
}

describe('FurnitureExplorer', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the furniture catalog and search controls', () => {
    renderFurnitureExplorer();

    expect(
      screen.getByRole('heading', { name: /Find pieces/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('searchbox', { name: 'Search furniture' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: 'Sort furniture' })
    ).toBeInTheDocument();
  });

  it('filters furniture by search text', async () => {
    const user = userEvent.setup();
    renderFurnitureExplorer();

    await user.type(
      screen.getByRole('searchbox', { name: 'Search furniture' }),
      'Cloud Sofa'
    );

    expect(screen.getByText('Showing 1 pieces')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cloud Sofa' })).toBeInTheDocument();
  });

  it('filters furniture by category', async () => {
    const user = userEvent.setup();
    renderFurnitureExplorer();

    await user.click(screen.getByRole('button', { name: 'Bedroom' }));

    expect(screen.getByText('Showing 3 pieces in Bedroom')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Platform Bed' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Cloud Sofa' })
    ).not.toBeInTheDocument();
  });

  it('adds and removes an item from the wishlist', async () => {
    const user = userEvent.setup();
    renderFurnitureExplorer();

    const cloudSofaCard = screen
      .getByRole('heading', { name: 'Cloud Sofa' })
      .closest('article');
    await user.click(
      within(cloudSofaCard).getByRole('button', { name: 'Add to wishlist' })
    );

    expect(screen.getByText('♡ Wishlist (1)')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Remove from wishlist' })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '♡ Wishlist (1)' }));
    expect(screen.getByText('Your saved collection')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Cloud Sofa' })
    ).toBeInTheDocument();

    await user.click(
      within(screen.getByRole('heading', { name: 'Cloud Sofa' }).closest('article'))
        .getByRole('button', { name: 'Remove from wishlist' })
    );
    expect(screen.getByText('Your wishlist is waiting')).toBeInTheDocument();
  });

  it('shows empty search feedback and resets filters', async () => {
    const user = userEvent.setup();
    renderFurnitureExplorer();

    await user.type(
      screen.getByRole('searchbox', { name: 'Search furniture' }),
      'missing furniture'
    );

    expect(screen.getByText('No furniture found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reset search' }));
    expect(screen.getByText('Showing 12 pieces')).toBeInTheDocument();
  });
});
