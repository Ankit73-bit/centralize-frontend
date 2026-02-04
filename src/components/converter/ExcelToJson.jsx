import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  IoCloudUploadOutline,
  IoDownloadOutline,
  IoDocumentTextOutline,
} from "react-icons/io5";
import {
  convertExcelToJson,
  downloadConvertedFile,
} from "../../store/slices/converterSlice";
import { Button, Card } from "../common";

const ExcelToJson = () => {
  const dispatch = useDispatch();
  const { loading, currentConversion, jsonPreview } = useSelector(
    (state) => state.converter,
  );

  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Handle file selection
  const handleFileSelect = (file) => {
    // Validate file type
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "text/csv",
    ];

    if (
      !validTypes.includes(file.type) &&
      !file.name.match(/\.(xlsx|xls|csv)$/i)
    ) {
      alert("Please upload a valid Excel file (.xlsx, .xls, .csv)");
      return;
    }

    setSelectedFile(file);
  };

  // Handle file input change
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  // Convert
  const handleConvert = () => {
    if (selectedFile) {
      dispatch(convertExcelToJson(selectedFile));
    }
  };

  // Download JSON
  const handleDownload = () => {
    if (currentConversion?.file) {
      dispatch(
        downloadConvertedFile({
          fileId: currentConversion.file.id,
          fileName: currentConversion.file.name,
        }),
      );
    }
  };

  // Copy JSON to clipboard
  const handleCopyJson = () => {
    if (jsonPreview) {
      navigator.clipboard.writeText(JSON.stringify(jsonPreview, null, 2));
      alert("JSON copied to clipboard!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Upload Excel File
        </h3>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-8 transition-colors ${
            dragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-gray-50"
          }`}
        >
          <input
            type="file"
            id="excel-upload"
            className="hidden"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            disabled={loading}
          />

          <div className="text-center">
            {selectedFile ? (
              <>
                <IoDocumentTextOutline
                  className="mx-auto text-green-500 mb-3"
                  size={48}
                />
                <p className="text-lg font-medium text-gray-900 mb-1">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>

                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={handleConvert}
                    loading={loading}
                    variant="primary"
                    icon={<IoCloudUploadOutline size={20} />}
                  >
                    Convert to JSON
                  </Button>

                  <Button
                    onClick={() => setSelectedFile(null)}
                    variant="outline"
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <IoCloudUploadOutline
                  className="mx-auto text-gray-400 mb-3"
                  size={48}
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Drop your Excel file here
                </h3>
                <p className="text-gray-600 mb-4">or click to browse</p>

                <label htmlFor="excel-upload">
                  <Button
                    as="span"
                    variant="primary"
                    className="cursor-pointer"
                  >
                    Select File
                  </Button>
                </label>

                <p className="text-sm text-gray-500 mt-4">
                  Supported formats: .xlsx, .xls, .csv
                </p>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* JSON Preview */}
      {jsonPreview && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              JSON Preview
            </h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopyJson}>
                Copy JSON
              </Button>
              <Button
                variant="success"
                size="sm"
                onClick={handleDownload}
                icon={<IoDownloadOutline size={18} />}
              >
                Download
              </Button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-green-400 font-mono">
              {JSON.stringify(jsonPreview, null, 2)}
            </pre>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Tips:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• First row will be used as JSON object keys</li>
          <li>• Multiple sheets will create separate arrays in JSON</li>
          <li>• Empty cells will be included as null values</li>
          <li>• Formulas will be converted to their calculated values</li>
        </ul>
      </Card>
    </div>
  );
};

export default ExcelToJson;
