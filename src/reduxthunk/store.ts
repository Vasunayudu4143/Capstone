// src/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { productsReducer } from '../reduxthunk/productsSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
  }
  
});

// Types for hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
