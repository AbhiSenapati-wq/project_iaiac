import { createSlice } from "@reduxjs/toolkit";
const courseSlice = createSlice({
  name: "courses",
  initialState: { list: [], selected: null, loading: false, error: null },
  reducers: {
    setCourses: (state, action) => { state.list = action.payload; },
    setSelected: (state, action) => { state.selected = action.payload; },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; }
  }
});
export const { setCourses, setSelected, setLoading, setError } = courseSlice.actions;
export default courseSlice.reducer;
