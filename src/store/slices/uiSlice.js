import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: true,
  selectedCells: [],
  editingCell: null,
  showFormatPanel: false,
  theme: "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },

    setSelectedCells: (state, action) => {
      state.selectedCells = action.payload;
    },

    setEditingCell: (state, action) => {
      state.editingCell = action.payload;
    },

    toggleFormatPanel: (state) => {
      state.showFormatPanel = !state.showFormatPanel;
    },

    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setSelectedCells,
  setEditingCell,
  toggleFormatPanel,
  setTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
