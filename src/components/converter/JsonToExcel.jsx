import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoCloudUploadOutline, IoDownloadOutline } from "react-icons/io5";
import {
  convertJsonToExcel,
  downloadConvertedFile,
} from "../../store/slices/converterSlice";
import { Button, Card } from "../common";

const JsonToExcel = () => {
  const dispatch = useDispatch();
  const { loading, currentConversion } = useSelector(
    (state) => state.converter,
  );

  const [jsonInput, setJsonInput] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState(null);

  const handleConvert = () => {
    setError(null);

    // Validate JSON
    if (!jsonInput.trim()) {
      setError("Please enter JSON data");
      return;
    }

    try {
      const parsedJson = JSON.parse(jsonInput);
      dispatch(
        convertJsonToExcel({
          jsonData: parsedJson,
          fileName: fileName || "converted",
        }),
      );
    } catch (err) {
      setError("Invalid JSON format. Please check your input.");
    }
  };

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

  const handleLoadSample = () => {
    const sample = [
      {
        name: "John Doe",
        age: 30,
        city: "New York",
        email: "john@example.com",
      },
      {
        name: "Jane Smith",
        age: 25,
        city: "London",
        email: "jane@example.com",
      },
      {
        name: "Bob Johnson",
        age: 35,
        city: "Tokyo",
        email: "bob@example.com",
      },
    ];
    setJsonInput(JSON.stringify(sample, null, 2));
    setFileName("sample-data");
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">JSON Input</h3>
          <Button variant="ghost" size="sm" onClick={handleLoadSample}>
            Load Sample
          </Button>
        </div>

        <div className="space-y-4">
          {/* File Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Name (optional)
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="e.g., my-data"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* JSON Textarea */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              JSON Data
            </label>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder='Paste your JSON here... e.g., [{"name": "John", "age": 30}]'
              rows={15}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Convert Button */}
          <Button
            onClick={handleConvert}
            loading={loading}
            variant="primary"
            size="lg"
            fullWidth
            icon={<IoCloudUploadOutline size={20} />}
          >
            Convert to Excel
          </Button>
        </div>
      </Card>

      {/* Result Section */}
      {currentConversion && (
        <Card className="bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-1">
                Conversion Successful!
              </h3>
              <p className="text-sm text-green-700">
                {currentConversion.file.name} ({currentConversion.file.size}{" "}
                bytes)
              </p>
            </div>
            <Button
              onClick={handleDownload}
              variant="success"
              icon={<IoDownloadOutline size={20} />}
            >
              Download Excel
            </Button>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Tips:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Supports array of objects:{" "}
            <code className="bg-blue-100 px-1 rounded">{"[{...}, {...}]"}</code>
          </li>
          <li>
            • Supports multiple sheets:{" "}
            <code className="bg-blue-100 px-1 rounded">
              {"{Sheet1: [...], Sheet2: [...]}"}
            </code>
          </li>
          <li>• Nested objects will be converted to JSON strings in cells</li>
          <li>• First object keys become Excel column headers</li>
        </ul>
      </Card>
    </div>
  );
};

export default JsonToExcel;
