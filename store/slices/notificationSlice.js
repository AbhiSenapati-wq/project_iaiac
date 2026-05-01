import { createSlice } from "@reduxjs/toolkit";
const notificationSlice = createSlice({
  name: "notifications",
  initialState: { list: [] },
  reducers: {
    addNotification: (state, action) => { state.list.unshift(action.payload); },
    removeNotification: (state, action) => { state.list = state.list.filter(n => n.id !== action.payload); },
    clearAll: (state) => { state.list = []; }
  }
});
export const { addNotification, removeNotification, clearAll } = notificationSlice.actions;
export default notificationSlice.reducer;
