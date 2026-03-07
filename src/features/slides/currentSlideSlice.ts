import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { slideService } from "../../services/slideService";

export const fetchSlideById = createAsyncThunk(
  "currentSlide/fetchById",
  async (id: string, { rejectWithValue }) => {
    try {
      // إحنا هنا بنجيب بيانات السلايد نفسه
      const data = await slideService.fetchSlideById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

interface CurrentSlideState {
  currentSlideId: string | null; // ضروري جداً للـ WorkArea
  data: any;
  loading: boolean;
  error: string | null;
}

const initialState: CurrentSlideState = {
  currentSlideId: null,
  data: null,
  loading: false,
  error: null,
};

const currentSlideSlice = createSlice({
  name: "currentSlide",
  initialState,
  reducers: {
    // أكشن يدوي لو حبيت تغير الـ ID بس من غير Fetch (مفيد للسرعة)
    setCurrentSlideId: (state, action) => {
      state.currentSlideId = action.payload;
    },
    clearCurrentSlide: (state) => {
      state.data = null;
      state.currentSlideId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlideById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSlideById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        // استخراج الـ ID من البيانات اللي راجعة وتخزينه
        state.currentSlideId = action.payload.id;
      })
      .addCase(fetchSlideById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentSlide, setCurrentSlideId } =
  currentSlideSlice.actions;
export default currentSlideSlice.reducer;
