import { IoDocumentOutline } from "react-icons/io5";

const EmptyState = ({
  icon: Icon = IoDocumentOutline,
  title = "No data",
  description = "Get started by uploading a file",
  action = null,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <Icon className="text-gray-400 mb-4" size={64} />
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;
