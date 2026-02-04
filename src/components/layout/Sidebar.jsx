import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import {
  IoDocumentTextOutline,
  IoCloudUploadOutline,
  IoFolderOpenOutline,
  IoTrashOutline,
} from "react-icons/io5";
import {
  clearCurrentFile,
  deleteExcelFile,
} from "../../store/slices/excelSlice";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sidebarOpen } = useSelector((state) => state.ui);
  const { files, currentFile } = useSelector((state) => state.excel);

  const handleFileClick = (file) => {
    navigate(`/editor/${file.id}`);
  };

  const handleDeleteFile = (e, fileId) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this file?")) {
      dispatch(deleteExcelFile(fileId));
    }
  };

  const handleNewFile = () => {
    dispatch(clearCurrentFile());
    navigate("/");
  };

  return (
    <aside
      className={clsx(
        "fixed left-0 top-[57px] h-[calc(100vh-57px)] bg-white border-r border-gray-200 transition-all duration-300 z-30",
        sidebarOpen ? "w-64" : "w-0",
      )}
    >
      <div className={clsx("h-full flex flex-col", !sidebarOpen && "hidden")}>
        {/* New File Button */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={handleNewFile}
            className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <IoCloudUploadOutline size={20} />
            <span>Upload New File</span>
          </button>
        </div>

        {/* Files List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
              Recent Files
            </h3>

            {files.length === 0 ? (
              <div className="text-center py-8">
                <IoFolderOpenOutline
                  className="mx-auto text-gray-400 mb-2"
                  size={48}
                />
                <p className="text-sm text-gray-600">No files yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {files.map((file) => (
                  <div
                    key={file.id}
                    onClick={() => handleFileClick(file)}
                    className={clsx(
                      "group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors",
                      currentFile?.id === file.id
                        ? "bg-blue-50 text-blue-700"
                        : "hover:bg-gray-100 text-gray-700",
                    )}
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <IoDocumentTextOutline
                        className="flex-shrink-0"
                        size={18}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {file.originalName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {file.sizeFormatted ||
                            `${Math.round(file.size / 1024)} KB`}
                        </p>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={(e) => handleDeleteFile(e, file.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-50 rounded transition-all"
                      aria-label="Delete file"
                    >
                      <IoTrashOutline size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <p>{files.length} file(s)</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
