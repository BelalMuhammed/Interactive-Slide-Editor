// store/elementsSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SlideElement {
  id: string;
  type: "text" | "image";
  content?: string;
  url?: string;
  x: number;
  y: number;
  z: number;
  width: string | number;
  height: string | number;
  z_index?: number;
  font_size?: number;
  color?: string;
}

interface ElementsState {
  items: SlideElement[];
  backgroundUrl: string;
}

const initialState: ElementsState = {
  items: [],
  backgroundUrl: "",
};

const elementsSlice = createSlice({
  name: "elements",
  initialState,
  reducers: {
    addElement: (state, action: PayloadAction<SlideElement>) => {
      state.items.push(action.payload);
    },

    setBackground: (state, action: PayloadAction<string>) => {
      state.backgroundUrl = action.payload;
    },

    updateElementPosition: (
      state,
      action: PayloadAction<{ id: string; x: number; y: number }>,
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.x = action.payload.x;
        item.y = action.payload.y;
      }
    },

    updateElementSize: (
      state,
      action: PayloadAction<{ id: string; width: any; height: any }>,
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.width = action.payload.width;
        item.height = action.payload.height;
      }
    },
    deleteElement: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setSlideContent: (
      state,
      action: PayloadAction<{ items: any[]; background: string }>,
    ) => {
      state.items = action.payload.items;
      state.backgroundUrl = action.payload.background;
    },
    updateFontSize: (
      state,
      action: PayloadAction<{ id: string | number; fontSize: number }>,
    ) => {
      const item = state.items.find((el) => el.id === action.payload.id);
      if (item) {
        item.font_size = action.payload.fontSize;
      }
    },
  },
});

export const {
  addElement,
  setBackground,
  updateElementPosition,
  updateElementSize,
  deleteElement,
  setSlideContent,
  updateFontSize,
} = elementsSlice.actions;

export default elementsSlice.reducer;
