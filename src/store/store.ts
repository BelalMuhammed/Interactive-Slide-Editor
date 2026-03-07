

import { configureStore } from "@reduxjs/toolkit";
import elementsReducer from "../features/slides/elementsSlice";
import slidesReducer from "../features/slides/slidesSlice";
import currentSlideReducer from "../features/slides/currentSlideSlice";
// 1. استيراد الـ authReducer
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    elements: elementsReducer,
    slides: slidesReducer,
    currentSlide: currentSlideReducer,
  },
});

// تصدير الأنواع (Types) للاستخدام مع TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
