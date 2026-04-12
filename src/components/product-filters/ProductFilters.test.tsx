import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductFilters from './ProductFilters';

vi.mock('../../utils/constants', () => ({
  categories: ['Shoes', 'Hats'],
  sizes: ['S', 'M'],
  colours: ['Red', 'Blue'],
  brands: ['Nike', 'Adidas'],
}));

describe('ProductFilters', () => {
  it('renders all filter sections', () => {
    render(<ProductFilters />);

    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Sizes')).toBeInTheDocument();
    expect(screen.getByText('Brand')).toBeInTheDocument();
  });

  it('renders filter options from constants', () => {
    render(<ProductFilters />);

    expect(screen.getByText('Shoes')).toBeInTheDocument();
    expect(screen.getByText('Hats')).toBeInTheDocument();

    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.getByText('M')).toBeInTheDocument();

    expect(screen.getByText('Red')).toBeInTheDocument();
    expect(screen.getByText('Blue')).toBeInTheDocument();

    expect(screen.getByText('Nike')).toBeInTheDocument();
    expect(screen.getByText('Adidas')).toBeInTheDocument();
  });

  it('toggles category selection on click', async () => {
    const user = userEvent.setup();
    render(<ProductFilters />);

    const button = screen.getByText('Shoes');
    expect(button).toHaveClass('bg-white');

    await user.click(button);
    expect(button).toHaveClass('bg-indigo-500');

    await user.click(button);
    expect(button).toHaveClass('bg-white');
  });

  it('allows multiple selections in same group', async () => {
    const user = userEvent.setup();
    render(<ProductFilters />);

    const shoes = screen.getByText('Shoes');
    const hats = screen.getByText('Hats');

    await user.click(shoes);
    await user.click(hats);

    expect(shoes).toHaveClass('bg-indigo-500');
    expect(hats).toHaveClass('bg-indigo-500');
  });

  it('handles independent state between groups', async () => {
    const user = userEvent.setup();
    render(<ProductFilters />);

    const shoes = screen.getByText('Shoes');
    const small = screen.getByText('S');

    await user.click(shoes);
    await user.click(small);

    expect(shoes).toHaveClass('bg-indigo-500');
    expect(small).toHaveClass('bg-indigo-500');
  });

  it('renders apply filters button', () => {
    render(<ProductFilters />);

    expect(
      screen.getByRole('button', { name: /apply filters/i }),
    ).toBeInTheDocument();
  });

  it('does not crash when clicking apply filters', async () => {
    const user = userEvent.setup();
    render(<ProductFilters />);

    const button = screen.getByRole('button', {
      name: /apply filters/i,
    });

    await user.click(button);

    expect(button).toBeInTheDocument();
  });
});
