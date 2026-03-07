import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { slideService } from "../../services/slideService";

export const fetchSlideById = createAsyncThunk(
  "currentSlide/fetchById",
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await slideService.fetchSlideById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

const currentSlideSlice = createSlice({
  name: "currentSlide",
  initialState: { data: null, loading: false, error: null },
  reducers: {
    clearCurrentSlide: (state) => {
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlideById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSlideById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSlideById.rejected, (state, action) => {
        state.loading = false;
        // state.error = action.payload as string;
      });
  },
});

export const { clearCurrentSlide } = currentSlideSlice.actions;
export default currentSlideSlice.reducer;
