import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  IoDocumentTextOutline,
  IoSwapHorizontalOutline,
  IoDocumentOutline,
  IoImageOutline,
  IoCloudUploadOutline,
  IoTimeOutline,
  IoCheckmarkCircleOutline,
} from "react-icons/io5";
import { Card } from "../components/common";

const Dashboard = () => {
  const navigate = useNavigate();
  const { files } = useSelector((state) => state.excel);

  // Service cards data
  const services = [
    // {
    //   id: "excel-editor",
    //   name: "Excel Editor",
    //   description:
    //     "Upload, edit, and download Excel files with full formatting support",
    //   icon: IoDocumentTextOutline,
    //   color: "blue",
    //   path: "/excel/upload",
    //   available: true,
    // },
    {
      id: "json-excel-converter",
      name: "JSON ↔ Excel",
      description: "Convert between JSON and Excel formats seamlessly",
      icon: IoSwapHorizontalOutline,
      color: "green",
      path: "/converter",
      available: true,
    },
    {
      id: "pdf-tools",
      name: "PDF Tools",
      description: "Merge, split, extract, and generate PDF documents",
      icon: IoDocumentOutline,
      color: "red",
      path: "/pdf",
      available: false,
      comingSoon: true,
    },
    {
      id: "image-converter",
      name: "Image Converter",
      description: "Convert, resize, and compress images",
      icon: IoImageOutline,
      color: "purple",
      path: "/image",
      available: false,
      comingSoon: true,
    },
  ];

  // Stats data
  const stats = [
    {
      label: "Total Files",
      value: files.length,
      icon: IoCloudUploadOutline,
      color: "blue",
    },
    {
      label: "Recent Activity",
      value: files.filter((f) => {
        const uploadDate = new Date(f.uploadedAt);
        const today = new Date();
        return uploadDate.toDateString() === today.toDateString();
      }).length,
      icon: IoTimeOutline,
      color: "green",
    },
    {
      label: "Completed",
      value: files.length,
      icon: IoCheckmarkCircleOutline,
      color: "purple",
    },
  ];

  const handleServiceClick = (service) => {
    if (service.available) {
      navigate(service.path);
    }
  };

  const getColorClasses = (color, type = "bg") => {
    const colors = {
      blue: {
        bg: "bg-blue-100",
        text: "text-blue-600",
        border: "border-blue-200",
        hover: "hover:bg-blue-50",
      },
      green: {
        bg: "bg-green-100",
        text: "text-green-600",
        border: "border-green-200",
        hover: "hover:bg-green-50",
      },
      red: {
        bg: "bg-red-100",
        text: "text-red-600",
        border: "border-red-200",
        hover: "hover:bg-red-50",
      },
      purple: {
        bg: "bg-purple-100",
        text: "text-purple-600",
        border: "border-purple-200",
        hover: "hover:bg-purple-50",
      },
    };
    return colors[color][type];
  };

  return (
    <div>
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Centralized Services
          </h1>
          <p className="text-lg text-gray-600">
            Your all-in-one platform for file processing and conversion
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat) => (
            <Card key={stat.label} padding="md" hover>
              <div className="flex items-center gap-4">
                <div
                  className={`${getColorClasses(stat.color, "bg")} p-3 rounded-lg`}
                >
                  <stat.icon
                    className={getColorClasses(stat.color, "text")}
                    size={24}
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Services Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Available Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.id}
                  padding="lg"
                  hover={service.available}
                  className={`relative ${
                    service.available
                      ? "cursor-pointer transition-all duration-200 hover:shadow-lg"
                      : "opacity-60 cursor-not-allowed"
                  }`}
                  onClick={() => handleServiceClick(service)}
                >
                  {/* Coming Soon Badge */}
                  {service.comingSoon && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
                        Coming Soon
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`${getColorClasses(service.color, "bg")} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}
                  >
                    <Icon
                      className={getColorClasses(service.color, "text")}
                      size={32}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>

                  {/* Action */}
                  {service.available && (
                    <div className="flex items-center text-sm font-medium text-blue-600">
                      Get Started
                      <svg
                        className="ml-2 w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        {files.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Activity
            </h2>

            <Card padding="none">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        File Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Size
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Uploaded
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {files.slice(0, 5).map((file) => (
                      <tr
                        key={file.id}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => navigate(`/excel/editor/${file.id}`)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <IoDocumentTextOutline
                              className="text-blue-600 mr-3"
                              size={20}
                            />
                            <span className="text-sm font-medium text-gray-900">
                              {file.originalName}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {file.sizeFormatted ||
                            `${Math.round(file.size / 1024)} KB`}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(file.uploadedAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
