import { configureStore } from "@reduxjs/toolkit";
import excelReducer from "./slices/excelSlice";
import uiReducer from "./slices/uiSlice";
import converterReducer from "./slices/converterSlice";

export const store = configureStore({
  reducer: {
    excel: excelReducer,
    ui: uiReducer,
    converter: converterReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: [
          "excel/download/fulfilled",
          "converter/download/fulfilled",
        ],
        // Ignore these paths in the state
        ignoredPaths: ["excel.excelData", "converter.jsonPreview"],
      },
    }),
});

export default store;
