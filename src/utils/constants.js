// API Base URL
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// File upload limits
export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const ALLOWED_FILE_TYPES = [
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
  "application/vnd.ms-excel", // .xls
  "text/csv", // .csv
  "application/vnd.ms-excel.sheet.macroEnabled.12", // .xlsm
];

export const ALLOWED_EXTENSIONS = [".xlsx", ".xls", ".csv", ".xlsm", ".xlsb"];

// Toast messages
export const TOAST_MESSAGES = {
  UPLOAD_SUCCESS: "File uploaded successfully!",
  UPLOAD_ERROR: "Failed to upload file",
  SAVE_SUCCESS: "Changes saved successfully!",
  SAVE_ERROR: "Failed to save changes",
  DELETE_SUCCESS: "File deleted successfully!",
  DELETE_ERROR: "Failed to delete file",
  DOWNLOAD_SUCCESS: "File downloaded successfully!",
  DOWNLOAD_ERROR: "Failed to download file",
};

// AG Grid default options
export const AG_GRID_OPTIONS = {
  enableCellTextSelection: true,
  ensureDomOrder: true,
  animateRows: true,
  rowSelection: "multiple",
};
