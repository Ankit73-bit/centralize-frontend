import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IoCloudUploadOutline, IoDocumentTextOutline } from "react-icons/io5";
import { uploadExcelFile, readExcelFile } from "../store/slices/excelSlice";
import { Button, Loader, Card } from "../components/common";
import {
  formatFileSize,
  isValidFileType,
  isValidFileSize,
} from "../utils/helpers";
import { ALLOWED_EXTENSIONS, MAX_FILE_SIZE } from "../utils/constants";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { uploading } = useSelector((state) => state.excel);

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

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
    if (!isValidFileType(file)) {
      alert(`Invalid file type. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`);
      return;
    }

    // Validate file size
    if (!isValidFileSize(file, MAX_FILE_SIZE)) {
      alert(`File size exceeds ${formatFileSize(MAX_FILE_SIZE)}`);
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

  // Upload file
  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      const result = await dispatch(uploadExcelFile(selectedFile)).unwrap();

      // After upload, read the file and navigate to editor
      await dispatch(readExcelFile(result.id)).unwrap();
      navigate(`/editor/${result.id}`);
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Excel Editor</h1>
        <p className="text-lg text-gray-600">
          Upload your Excel file to start editing
        </p>
      </div>

      {/* Upload Area */}
      <Card padding="lg">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-12 transition-colors ${
            dragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-gray-50"
          }`}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept={ALLOWED_EXTENSIONS.join(",")}
            onChange={handleFileChange}
            disabled={uploading}
          />

          <div className="text-center">
            <IoCloudUploadOutline
              className="mx-auto text-gray-400 mb-4"
              size={64}
            />

            {selectedFile ? (
              <>
                <div className="mb-4">
                  <IoDocumentTextOutline
                    className="inline-block text-green-500 mb-2"
                    size={48}
                  />
                  <p className="text-lg font-medium text-gray-900">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>

                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={handleUpload}
                    loading={uploading}
                    variant="primary"
                    size="lg"
                  >
                    Upload & Edit
                  </Button>

                  <Button
                    onClick={() => setSelectedFile(null)}
                    variant="outline"
                    size="lg"
                    disabled={uploading}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drop your Excel file here
                </h3>
                <p className="text-gray-600 mb-6">or click to browse</p>

                <label htmlFor="file-upload">
                  <Button
                    as="span"
                    variant="primary"
                    size="lg"
                    className="cursor-pointer"
                  >
                    Select File
                  </Button>
                </label>

                <p className="text-sm text-gray-500 mt-6">
                  Supported formats: {ALLOWED_EXTENSIONS.join(", ")}
                  <br />
                  Maximum size: {formatFileSize(MAX_FILE_SIZE)}
                </p>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <Card hover>
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <IoDocumentTextOutline className="text-blue-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Multiple Formats
            </h3>
            <p className="text-sm text-gray-600">
              Support for .xlsx, .xls, .csv, and more
            </p>
          </div>
        </Card>

        <Card hover>
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <IoCloudUploadOutline className="text-green-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Fast Processing
            </h3>
            <p className="text-sm text-gray-600">
              Quick upload and instant editing
            </p>
          </div>
        </Card>

        <Card hover>
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <IoDocumentTextOutline className="text-purple-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Preserve Formatting
            </h3>
            <p className="text-sm text-gray-600">
              Keep your cell styles and formats
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Home;
