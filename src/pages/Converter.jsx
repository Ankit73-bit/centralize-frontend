import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBackOutline, IoSwapHorizontalOutline } from "react-icons/io5";
import { Button, Card } from "../components/common";
import JsonToExcel from "../components/converter/JsonToExcel";
import ExcelToJson from "../components/converter/ExcelToJson";

const Converter = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("json-to-excel");

  const tabs = [
    { id: "json-to-excel", label: "JSON → Excel" },
    { id: "excel-to-json", label: "Excel → JSON" },
  ];

  return (
    <div>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            icon={<IoArrowBackOutline size={18} />}
            className="mb-4"
          >
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-100 p-3 rounded-lg">
              <IoSwapHorizontalOutline className="text-green-600" size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                JSON ↔ Excel Converter
              </h1>
              <p className="text-gray-600">
                Convert between JSON and Excel formats seamlessly
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Card padding="none" className="mb-6">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Tab Content */}
        <div>
          {activeTab === "json-to-excel" && <JsonToExcel />}
          {activeTab === "excel-to-json" && <ExcelToJson />}
        </div>
      </div>
    </div>
  );
};

export default Converter;
