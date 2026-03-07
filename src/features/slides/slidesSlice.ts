import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { slideService } from "../../services/slideService";

// export const fetchSlides = createAsyncThunk(
//   "slides/fetchAll",
//   async (params: { page?: number; name?: string }, { rejectWithValue }) => {
//     try {
//       // نستخدم axios مباشرة من خلال السيرفس للحصول على الـ full response
//       const response = await slideService.fetchSlidesExtended(params);

//       return {
//         data: response.data,
//         // سحب إجمالي العناصر من Header المتصفح (json-server يرسلها في x-total-count)
//         totalCount: Number(response.headers["x-total-count"]) || 0,
//         page: params.page || 1,
//       };
//     } catch (error: any) {
//       const message = error.response?.data?.message || "Failed to fetch slides";
//       return rejectWithValue(message);
//     }
//   },
// );
export const fetchSlides = createAsyncThunk(
  "slides/fetchAll",
  async (
    params: { page?: number; limit?: number; name?: string },
    { rejectWithValue },
  ) => {
    try {
      // إذا كنت تريد جلب الكل، لا ترسل page و limit في الـ Sidebar
      const response = await slideService.fetchSlidesExtended(params);

      return {
        data: response.data,
        // x-total-count مهم جداً للـ Pagination لو شغالين بيه
        totalCount:
          Number(response.headers["x-total-count"]) || response.data.length,
        page: params.page || 1,
      };
    } catch (error: any) {
      const message = error.response?.data?.message || "Failed to fetch slides";
      return rejectWithValue(message);
    }
  },
);
interface SlidesState {
  list: any[];
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
}

const initialState: SlidesState = {
  list: [],
  totalCount: 0,
  currentPage: 1,
  loading: false,
  error: null,
};

const slidesSlice = createSlice({
  name: "slides",
  initialState,
  reducers: {
    clearSlides: (state) => {
      state.list = [];
      state.totalCount = 0;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlides.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSlides.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchSlides.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSlides, setCurrentPage } = slidesSlice.actions;
export default slidesSlice.reducer;
