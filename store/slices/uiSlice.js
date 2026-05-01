import { createSlice } from "@reduxjs/toolkit";
const uiSlice = createSlice({
  name: "ui",
  initialState: { sidebarOpen: false, modalOpen: false, theme: "dark" },
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    toggleModal: (state) => { state.modalOpen = !state.modalOpen; },
    setTheme: (state, action) => { state.theme = action.payload; }
  }
});
export const { toggleSidebar, toggleModal, setTheme } = uiSlice.actions;
export default uiSlice.reducer;
