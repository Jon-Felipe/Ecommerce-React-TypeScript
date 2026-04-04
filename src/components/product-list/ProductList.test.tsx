import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductList from './ProductList';

import type { Product } from '../../utils/types';

// mock ProductCard
vi.mock('../product-card/ProductCard', () => ({
  default: ({ product }: { product: Product }) => (
    <div data-testid='product-card'>{product.name}</div>
  ),
}));

// mock products data
vi.mock('../../utils/constants', () => ({
  products: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
  })),
}));

describe('ProductList Component', () => {
  it('renders the ProductList component', () => {
    render(<ProductList />);
  });

  it('should render a maximum of 8 product cards', () => {
    render(<ProductList />);
    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(8);
  });

  it('should pass product data to ProductCard', () => {
    render(<ProductList />);

    const firstCard = screen.getByText('Product 1');
    expect(firstCard).toBeInTheDocument();
  });
});
