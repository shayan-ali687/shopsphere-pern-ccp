import { createSlice } from "@reduxjs/toolkit";

const savedCart = localStorage.getItem("shopsphere-cart");
const initialState = {
  items: savedCart ? JSON.parse(savedCart) : [],
};

function saveCart(items) {
  localStorage.setItem("shopsphere-cart", JSON.stringify(items));
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity = Math.min(
          existingItem.quantity + quantity,
          product.stock
        );
        existingItem.stock = product.stock;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          category: product.category,
          emoji: product.emoji,
          stock: product.stock,
          quantity: Math.min(quantity, product.stock),
        });
      }
      saveCart(state.items);
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find((cartItem) => cartItem.id === action.payload);
      if (item && item.quantity < item.stock) item.quantity += 1;
      saveCart(state.items);
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find((cartItem) => cartItem.id === action.payload);
      if (!item) return;
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter((cartItem) => cartItem.id !== action.payload);
      }
      saveCart(state.items);
    },

    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveCart(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;
