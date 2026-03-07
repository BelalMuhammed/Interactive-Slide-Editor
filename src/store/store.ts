import { configureStore } from "@reduxjs/toolkit";
// 1. استيراد الريدوسر باسم من اختيارك (مثلاً elementsReducer)
import elementsReducer from "../features/slides/elementsSlice";
import slidesReducer from "../features/slides/slidesSlice";
import currentSlideReducer from "../features/slides/currentSlideSlice";
export const store = configureStore({
  reducer: {
    elements: elementsReducer,
    slides: slidesReducer,
    currentSlide: currentSlideReducer,
  },
});

// 3. تصدير الأنواع (Types) عشان تستخدمها مع الـ TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
