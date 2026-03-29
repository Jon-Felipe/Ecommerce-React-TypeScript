import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '../features/cart/cartSlice';

export function renderWithProviders(ui: ReactElement) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
  });

  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
}
