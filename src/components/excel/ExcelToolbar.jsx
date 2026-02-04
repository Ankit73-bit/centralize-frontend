import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  IoSaveOutline,
  IoDownloadOutline,
  IoArrowBackOutline,
  IoRefreshOutline,
} from "react-icons/io5";
import { Button } from "../common";
import {
  updateExcelFile,
  downloadExcelFile,
  readExcelFile,
} from "../../store/slices/excelSlice";
import { gridToExcelData } from "../../utils/helpers";

const ExcelToolbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentFile, excelData, saving, hasUnsavedChanges } = useSelector(
    (state) => state.excel,
  );

  // Save changes
  const handleSave = async () => {
    if (!currentFile || !excelData) return;

    try {
      // For now, we're just saving the existing data
      // When we implement grid editing, we'll convert grid data to Excel format
      await dispatch(
        updateExcelFile({
          fileId: currentFile.id,
          data: excelData,
        }),
      ).unwrap();
    } catch (error) {
      console.error("Save failed:", error);
    }
  };

  // Download file
  const handleDownload = async () => {
    if (!currentFile) return;

    try {
      await dispatch(
        downloadExcelFile({
          fileId: currentFile.id,
          fileName: currentFile.originalName,
        }),
      ).unwrap();
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  // Refresh/Reload file
  const handleRefresh = () => {
    if (!currentFile) return;
    dispatch(readExcelFile(currentFile.id));
  };

  // Go back to home
  const handleBack = () => {
    if (hasUnsavedChanges) {
      if (
        !window.confirm(
          "You have unsaved changes. Are you sure you want to leave?",
        )
      ) {
        return;
      }
    }
    navigate("/");
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-3">
          <Button
            onClick={handleBack}
            variant="ghost"
            size="sm"
            icon={<IoArrowBackOutline size={18} />}
          >
            Back
          </Button>

          <div className="border-l border-gray-300 h-6" />

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {currentFile?.originalName || "Untitled"}
            </h2>
            <p className="text-xs text-gray-500">
              {hasUnsavedChanges ? "Unsaved changes" : "All changes saved"}
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Button
            onClick={handleRefresh}
            variant="ghost"
            size="sm"
            icon={<IoRefreshOutline size={18} />}
          >
            Refresh
          </Button>

          <Button
            onClick={handleSave}
            variant="primary"
            size="sm"
            loading={saving}
            disabled={!hasUnsavedChanges}
            icon={<IoSaveOutline size={18} />}
          >
            Save
          </Button>

          <Button
            onClick={handleDownload}
            variant="success"
            size="sm"
            icon={<IoDownloadOutline size={18} />}
          >
            Download
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExcelToolbar;
