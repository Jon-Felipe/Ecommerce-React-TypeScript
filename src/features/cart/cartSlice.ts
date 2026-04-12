import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// extras
import type { CartItem } from '../../utils/types';

type QuantityAction = 'increase' | 'decrease';

interface ToggleCartPayload {
  id: CartItem['id'];
  action: QuantityAction;
}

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
      const item = state.items.find((item) => item.id === payload.id);
      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalPrice -= item.price * item.quantity;

      state.items = state.items.filter((item) => item.id !== payload.id);
    },
    toggleCartQuantity: (
      state,
      { payload }: PayloadAction<ToggleCartPayload>,
    ) => {
      const { id, action } = payload;

      const cartItemIndex = state.items.findIndex((item) => item.id === id);
      if (cartItemIndex === -1) return;

      const item = state.items[cartItemIndex];

      if (action === 'decrease') {
        if (item.quantity === 1) {
          state.items.splice(cartItemIndex, 1);
        } else {
          item.quantity -= 1;
        }
        state.totalQuantity -= 1;
        state.totalPrice -= item.price;
      } else {
        item.quantity += 1;
        state.totalQuantity += 1;
        state.totalPrice += item.price;
      }
    },
  },
});

export const { addToCart, removeFromCart, toggleCartQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;
