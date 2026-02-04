import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { excelAPI } from "../../services/api";
import toast from "react-hot-toast";

// Async Thunks (API calls)

// Upload Excel file
export const uploadExcelFile = createAsyncThunk(
  "excel/upload",
  async (file, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await excelAPI.upload(formData);
      toast.success("File uploaded successfully!");
      return response.data;
    } catch (error) {
      toast.error(error.error?.message || "Failed to upload file");
      return rejectWithValue(error.error?.message || "Upload failed");
    }
  },
);

// Read Excel file
export const readExcelFile = createAsyncThunk(
  "excel/read",
  async (fileId, { rejectWithValue }) => {
    try {
      const response = await excelAPI.read(fileId);
      return response.data;
    } catch (error) {
      toast.error(error.error?.message || "Failed to read file");
      return rejectWithValue(error.error?.message || "Read failed");
    }
  },
);

// Update Excel file
export const updateExcelFile = createAsyncThunk(
  "excel/update",
  async ({ fileId, data }, { rejectWithValue }) => {
    try {
      const response = await excelAPI.update(fileId, data);
      toast.success("File updated successfully!");
      return response.data;
    } catch (error) {
      toast.error(error.error?.message || "Failed to update file");
      return rejectWithValue(error.error?.message || "Update failed");
    }
  },
);

// Delete Excel file
export const deleteExcelFile = createAsyncThunk(
  "excel/delete",
  async (fileId, { rejectWithValue }) => {
    try {
      await excelAPI.delete(fileId);
      toast.success("File deleted successfully!");
      return fileId;
    } catch (error) {
      toast.error(error.error?.message || "Failed to delete file");
      return rejectWithValue(error.error?.message || "Delete failed");
    }
  },
);

// Download Excel file
export const downloadExcelFile = createAsyncThunk(
  "excel/download",
  async ({ fileId, fileName }, { rejectWithValue }) => {
    try {
      const response = await excelAPI.download(fileId);

      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("File downloaded successfully!");
      return true;
    } catch (error) {
      toast.error(error.error?.message || "Failed to download file");
      return rejectWithValue(error.error?.message || "Download failed");
    }
  },
);

// Initial state
const initialState = {
  files: [],
  currentFile: null,
  excelData: null,
  activeSheetIndex: 0,
  loading: false,
  uploading: false,
  saving: false,
  error: null,
  hasUnsavedChanges: false,
};

// Excel slice
const excelSlice = createSlice({
  name: "excel",
  initialState,
  reducers: {
    // Set active sheet
    setActiveSheet: (state, action) => {
      state.activeSheetIndex = action.payload;
    },

    // Update Excel data locally (before saving)
    updateExcelDataLocally: (state, action) => {
      state.excelData = action.payload;
      state.hasUnsavedChanges = true;
    },

    // Clear current file
    clearCurrentFile: (state) => {
      state.currentFile = null;
      state.excelData = null;
      state.activeSheetIndex = 0;
      state.hasUnsavedChanges = false;
    },

    // Reset error
    clearError: (state) => {
      state.error = null;
    },

    // Mark changes as saved
    markChangesSaved: (state) => {
      state.hasUnsavedChanges = false;
    },
  },
  extraReducers: (builder) => {
    // Upload Excel file
    builder
      .addCase(uploadExcelFile.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadExcelFile.fulfilled, (state, action) => {
        state.uploading = false;
        state.currentFile = action.payload;
        state.files.push(action.payload);
      })
      .addCase(uploadExcelFile.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      });

    // Read Excel file
    builder
      .addCase(readExcelFile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(readExcelFile.fulfilled, (state, action) => {
        state.loading = false;
        state.excelData = action.payload;
        state.activeSheetIndex = 0;
        state.hasUnsavedChanges = false;
      })
      .addCase(readExcelFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Update Excel file
    builder
      .addCase(updateExcelFile.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateExcelFile.fulfilled, (state, action) => {
        state.saving = false;
        state.currentFile = action.payload;
        state.hasUnsavedChanges = false;
      })
      .addCase(updateExcelFile.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      });

    // Delete Excel file
    builder
      .addCase(deleteExcelFile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteExcelFile.fulfilled, (state, action) => {
        state.loading = false;
        state.files = state.files.filter((file) => file.id !== action.payload);
        if (state.currentFile?.id === action.payload) {
          state.currentFile = null;
          state.excelData = null;
        }
      })
      .addCase(deleteExcelFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Download Excel file
    builder
      .addCase(downloadExcelFile.pending, (state) => {
        state.loading = true;
      })
      .addCase(downloadExcelFile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(downloadExcelFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setActiveSheet,
  updateExcelDataLocally,
  clearCurrentFile,
  clearError,
  markChangesSaved,
} = excelSlice.actions;

export default excelSlice.reducer;
