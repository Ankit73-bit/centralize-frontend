import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { readExcelFile } from "../store/slices/excelSlice";
import { Loader, ErrorMessage } from "../components/common";

// Excel components (we'll create these next)
import ExcelToolbar from "../components/excel/ExcelToolbar";
import SheetTabs from "../components/excel/SheetTabs";
import ExcelGrid from "../components/excel/ExcelGrid";

const Editor = () => {
  const { fileId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentFile, excelData, loading, error } = useSelector(
    (state) => state.excel,
  );

  useEffect(() => {
    if (fileId) {
      dispatch(readExcelFile(fileId));
    }
  }, [fileId, dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader size="lg" text="Loading Excel file..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <ErrorMessage
          message={error}
          onRetry={() => dispatch(readExcelFile(fileId))}
        />
      </div>
    );
  }

  if (!excelData) {
    return (
      <div className="flex items-center justify-center h-full">
        <ErrorMessage message="No file loaded" onRetry={() => navigate("/")} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Toolbar */}
      <ExcelToolbar />

      {/* Sheet Tabs */}
      <SheetTabs />

      {/* Excel Grid */}
      <div className="flex-1 overflow-hidden">
        <ExcelGrid />
      </div>
    </div>
  );
};

export default Editor;
