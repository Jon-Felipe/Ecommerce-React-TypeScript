import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// extras
import type { CartItem } from '../../utils/types';

export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, { payload }: PayloadAction<CartItem>) => {
      const existingCartItemIndex = state.items.findIndex(
        (item) => item.id === payload.id,
      );
      if (existingCartItemIndex === -1) {
        state.items.push(payload);
      } else {
        state.items[existingCartItemIndex].quantity += payload.quantity;
      }

      state.totalQuantity += payload.quantity;
      state.totalPrice += payload.price * payload.quantity;
    },
    removeFromCart: (
      state,
      { payload }: PayloadAction<Pick<CartItem, 'id'>>,
    ) => {
      const newCartItems = state.items.filter((item) => item.id !== payload.id);
      state.items = newCartItems;
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
