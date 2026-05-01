import { createSlice } from "@reduxjs/toolkit";
const enrollmentSlice = createSlice({
  name: "enrollment",
  initialState: { list: [], loading: false },
  reducers: {
    setEnrollments: (state, action) => { state.list = action.payload; },
    setLoading: (state, action) => { state.loading = action.payload; }
  }
});
export const { setEnrollments, setLoading } = enrollmentSlice.actions;
export default enrollmentSlice.reducer;
