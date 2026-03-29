import { screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import userEvent from '@testing-library/user-event';

import { renderWithProviders } from '../../utils/testUtils';
import ProductCard from './ProductCard';

import type { Product } from '../../utils/types';

describe('ProductCard Component', () => {
  const product: Product = {
    id: 101,
    name: 'Classic Hoodie',
    description: 'A cozy cotton hoodie with adjustable drawstrings.',
    price: 49.99,
    inStock: true,
    category: 'Jacket',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Grey', 'Navy'],
    material: 'Cotton',
    brand: 'UrbanWear',
    rating: 4.5,
    images: [
      'https://assets.superbalistcdn.co.za/300x432/filters:quality(75):format(jpg)/4375221/original.jpg',
    ],
    dateAdded: new Date('2026-03-01'),
  };

  it('renders the ProductCard component', () => {
    renderWithProviders(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('img', { name: /classic hoodie/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /classic hoodie/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/urbanwear/i)).toBeInTheDocument();
    expect(screen.getByText(/\$49\.99/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /add to cart/i }),
    ).toBeInTheDocument();
  });

  it('should disable add to cart button if product is out of stock', () => {
    renderWithProviders(
      <MemoryRouter>
        <ProductCard product={{ ...product, inStock: false }} />
      </MemoryRouter>,
    );

    const addToCartBtn = screen.getByRole('button', { name: /add to cart/i });
    expect(addToCartBtn).toBeDisabled();
  });

  it('should show "Out of Stock" label when product is unavailable', () => {
    renderWithProviders(
      <MemoryRouter>
        <ProductCard product={{ ...product, inStock: false }} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
  });

  it('should add item to cart when button is clicked', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    const addToCartBtn = screen.getByRole('button', { name: /add to cart/i });

    await user.click(addToCartBtn);

    const state = store.getState();

    expect(state.cart.items).toHaveLength(1);
    expect(state.cart.items[0]).toEqual({
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      quantity: 1,
    });

    expect(state.cart.totalQuantity).toBe(1);
    expect(state.cart.totalPrice).toBe(product.price);
  });

  it('should increase quantity if same product is added twice', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    const addToCartBtn = screen.getByRole('button', { name: /add to cart/i });

    await user.click(addToCartBtn);
    await user.click(addToCartBtn);

    const state = store.getState();

    expect(state.cart.items).toHaveLength(1);
    expect(state.cart.items[0].quantity).toBe(2);
    expect(state.cart.totalQuantity).toBe(2);
  });
});
