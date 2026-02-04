/**
 * Format file size to human readable format
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Validate file type
 */
export const isValidFileType = (file) => {
  const validTypes = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel",
    "text/csv",
  ];
  return validTypes.includes(file.type);
};

/**
 * Validate file size
 */
export const isValidFileSize = (file, maxSize = 50 * 1024 * 1024) => {
  return file.size <= maxSize;
};

/**
 * Download file from blob
 */
export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

/**
 * Convert Excel data to AG Grid format
 */
export const excelToGridData = (excelData) => {
  if (!excelData || !excelData.sheets || excelData.sheets.length === 0) {
    return { columnDefs: [], rowData: [] };
  }

  const sheet = excelData.sheets[0];

  if (!sheet.data || sheet.data.length === 0) {
    return { columnDefs: [], rowData: [] };
  }

  // First row as headers
  const headers = sheet.data[0] || [];

  // Create column definitions
  const columnDefs = headers.map((cell, index) => ({
    headerName: cell.value || `Column ${index + 1}`,
    field: `col${index}`,
    editable: true,
    sortable: true,
    filter: true,
    resizable: true,
  }));

  // Convert data rows
  const rowData = sheet.data.slice(1).map((row) => {
    const rowObj = {};
    row.forEach((cell, index) => {
      rowObj[`col${index}`] = cell.value;
    });
    return rowObj;
  });

  return { columnDefs, rowData };
};

/**
 * Convert AG Grid data back to Excel format
 */
export const gridToExcelData = (columnDefs, rowData, sheetName = "Sheet1") => {
  // Create header row
  const headerRow = columnDefs.map((col) => ({
    value: col.headerName,
  }));

  // Create data rows
  const dataRows = rowData.map((row) => {
    return columnDefs.map((col) => ({
      value: row[col.field] || "",
    }));
  });

  return {
    sheets: [
      {
        name: sheetName,
        data: [headerRow, ...dataRows],
      },
    ],
  };
};
