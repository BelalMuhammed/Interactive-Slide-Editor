// import { configureStore } from "@reduxjs/toolkit";
// // 1. استيراد الريدوسر باسم من اختيارك (مثلاً elementsReducer)
// import elementsReducer from "../features/slides/elementsSlice";
// import slidesReducer from "../features/slides/slidesSlice";
// import currentSlideReducer from "../features/slides/currentSlideSlice";
// export const store = configureStore({
//   reducer: {
//     elements: elementsReducer,
//     slides: slidesReducer,
//     currentSlide: currentSlideReducer,
//   },
// });

// // 3. تصدير الأنواع (Types) عشان تستخدمها مع الـ TypeScript
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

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
