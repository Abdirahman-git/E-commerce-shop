import { createSlice } from "@reduxjs/toolkit";

const updateTotals = (state) => {
  let qty = 0;
  let price = 0;
  state.items.forEach((item) => {
    qty += item.quantity;
    price += item.price * item.quantity;
  });
  state.totalQuantity = qty;
  state.totalPrice = parseFloat(price.toFixed(2));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalPrice: 0,
    totalQuantity: 0,
  },
  reducers: {
    addItemToCart: (state, action) => {
      const existingItem = state.items.find((item) => item._id === action.payload._id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      updateTotals(state);
    },
    removeItemFromCart: (state, action) => {
      state.items = state.items.filter((item, index) => index !== action.payload);
      updateTotals(state);
    },
    increment: (state, action) => {
      const item = state.items[action.payload];
      if (item) {
        item.quantity += 1;
      }
      updateTotals(state);
    },
    decrement: (state, action) => {
      const item = state.items[action.payload];
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
      updateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },
    // Keep these for backward compatibility if needed, but they are now automatic
    calculateTotalquantity: (state) => {
      updateTotals(state);
    },
    calculateTotalPrice: (state) => {
      updateTotals(state);
    }
  },
});

export const {
  addItemToCart,
  removeItemFromCart,
  increment,
  decrement,
  calculateTotalquantity,
  calculateTotalPrice,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;