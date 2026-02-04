import { useMemo, useCallback, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";

// Import styles
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import { updateExcelDataLocally } from "../../store/slices/excelSlice";
import { Loader, EmptyState } from "../common";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

const ExcelGrid = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();

  const { excelData, activeSheetIndex, loading } = useSelector(
    (state) => state.excel,
  );

  // Get active sheet
  const activeSheet = useMemo(() => {
    if (!excelData || !excelData.sheets) return null;
    return excelData.sheets[activeSheetIndex];
  }, [excelData, activeSheetIndex]);

  // Convert Excel data to AG Grid format
  const { columnDefs, rowData } = useMemo(() => {
    if (!activeSheet || !activeSheet.data || activeSheet.data.length === 0) {
      return { columnDefs: [], rowData: [] };
    }

    // First row as headers
    const headers = activeSheet.data[0] || [];

    // Create column definitions
    const cols = headers.map((cell, index) => ({
      headerName: cell.value?.toString() || `Column ${index + 1}`,
      field: `col${index}`,
      editable: true,
      sortable: true,
      filter: true,
      resizable: true,
      minWidth: 120,
      flex: 1,
    }));

    // Convert data rows
    const rows = activeSheet.data.slice(1).map((row, rowIndex) => {
      const rowObj = { id: rowIndex };
      row.forEach((cell, colIndex) => {
        rowObj[`col${colIndex}`] = cell.value;
      });
      return rowObj;
    });

    return { columnDefs: cols, rowData: rows };
  }, [activeSheet]);

  // Default column definition
  const defaultColDef = useMemo(
    () => ({
      editable: true,
      sortable: true,
      filter: true,
      resizable: true,
      minWidth: 120,
    }),
    [],
  );

  // Grid options
  const gridOptions = useMemo(
    () => ({
      enableCellTextSelection: true,
      ensureDomOrder: true,
      animateRows: true,
      rowSelection: "multiple",
      suppressRowClickSelection: true,
      enableRangeSelection: true,
      suppressMenuHide: false,
      suppressContextMenu: false,
    }),
    [],
  );

  // Handle cell value change
  const onCellValueChanged = useCallback(
    (params) => {
      console.log("Cell changed:", params);

      // Get all row data
      const allRows = [];
      params.api.forEachNode((node) => allRows.push(node.data));

      // Convert back to Excel format
      const headers = columnDefs.map((col) => ({ value: col.headerName }));
      const dataRows = allRows.map((row) => {
        return columnDefs.map((col) => ({
          value: row[col.field] || "",
        }));
      });

      // Update Excel data
      const updatedSheets = [...excelData.sheets];
      updatedSheets[activeSheetIndex] = {
        ...activeSheet,
        data: [headers, ...dataRows],
      };

      dispatch(
        updateExcelDataLocally({
          ...excelData,
          sheets: updatedSheets,
        }),
      );
    },
    [columnDefs, excelData, activeSheet, activeSheetIndex, dispatch],
  );

  // Handle grid ready
  const onGridReady = useCallback((params) => {
    // Auto-size columns on load
    setTimeout(() => {
      params.api.sizeColumnsToFit();
    }, 100);
  }, []);

  // Debug: Log data
  useEffect(() => {
    console.log("Active Sheet:", activeSheet);
    console.log("Column Defs:", columnDefs);
    console.log("Row Data:", rowData);
  }, [activeSheet, columnDefs, rowData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader size="lg" text="Loading spreadsheet..." />
      </div>
    );
  }

  if (!activeSheet) {
    return (
      <div className="flex items-center justify-center h-full">
        <EmptyState
          title="No sheet selected"
          description="Select a sheet to view its contents"
        />
      </div>
    );
  }

  if (columnDefs.length === 0 || rowData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <EmptyState
          title="No data"
          description="This sheet appears to be empty"
        />
      </div>
    );
  }

  return (
    <div className="ag-theme-alpine w-full h-full">
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onCellValueChanged={onCellValueChanged}
        onGridReady={onGridReady}
        enableCellTextSelection={true}
        ensureDomOrder={true}
        animateRows={true}
        rowSelection="multiple"
        enableClickSelection={true}
        cellSelection={true}
      />
    </div>
  );
};

export default ExcelGrid;
