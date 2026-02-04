import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 30000, // 30 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth token here later
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle errors globally
    const errorMessage =
      error.response?.data?.error?.message ||
      error.message ||
      "Something went wrong";
    console.error("API Error:", errorMessage);
    return Promise.reject(error.response?.data || error);
  },
);

// Excel API endpoints
export const excelAPI = {
  // Upload Excel file
  upload: (formData) => {
    return api.post("/excel/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // Read Excel file
  read: (fileId) => {
    return api.get(`/excel/${fileId}/read`);
  },

  // Update Excel file
  update: (fileId, data) => {
    return api.put(`/excel/${fileId}/write`, { data });
  },

  // Download Excel file
  download: (fileId) => {
    return api.get(`/excel/${fileId}/download`, {
      responseType: "blob",
    });
  },

  // Delete Excel file
  delete: (fileId) => {
    return api.delete(`/excel/${fileId}`);
  },

  // Get file info
  getInfo: (fileId) => {
    return api.get(`/excel/${fileId}/info`);
  },
};

export default api;
