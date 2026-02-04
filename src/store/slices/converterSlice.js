import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Async Thunks

// Convert JSON to Excel
export const convertJsonToExcel = createAsyncThunk(
  "converter/jsonToExcel",
  async ({ jsonData, fileName }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/converter/json-to-excel`,
        { jsonData, fileName },
      );
      toast.success("JSON converted to Excel successfully!");
      return response.data.data;
    } catch (error) {
      const message =
        error.response?.data?.error?.message || "Conversion failed";
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// Convert Excel to JSON
export const convertExcelToJson = createAsyncThunk(
  "converter/excelToJson",
  async (file, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        `${API_BASE_URL}/converter/excel-to-json`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      toast.success("Excel converted to JSON successfully!");
      return response.data.data;
    } catch (error) {
      const message =
        error.response?.data?.error?.message || "Conversion failed";
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// Download file
export const downloadConvertedFile = createAsyncThunk(
  "converter/download",
  async ({ fileId, fileName }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/converter/download/${fileId}`,
        {
          responseType: "blob",
        },
      );

      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response.data]));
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
      const message = "Download failed";
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// Initial state
const initialState = {
  conversions: [],
  currentConversion: null,
  jsonPreview: null,
  excelPreview: null,
  loading: false,
  error: null,
};

// Converter slice
const converterSlice = createSlice({
  name: "converter",
  initialState,
  reducers: {
    clearConversion: (state) => {
      state.currentConversion = null;
      state.jsonPreview = null;
      state.excelPreview = null;
      state.error = null;
    },
    setJsonPreview: (state, action) => {
      state.jsonPreview = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // JSON to Excel
    builder
      .addCase(convertJsonToExcel.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(convertJsonToExcel.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConversion = action.payload;
        state.conversions.push(action.payload);
      })
      .addCase(convertJsonToExcel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Excel to JSON
    builder
      .addCase(convertExcelToJson.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(convertExcelToJson.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConversion = action.payload;
        state.jsonPreview = action.payload.jsonData;
        state.conversions.push(action.payload);
      })
      .addCase(convertExcelToJson.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Download
    builder
      .addCase(downloadConvertedFile.pending, (state) => {
        state.loading = true;
      })
      .addCase(downloadConvertedFile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(downloadConvertedFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearConversion, setJsonPreview, clearError } =
  converterSlice.actions;

export default converterSlice.reducer;
