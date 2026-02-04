import { useNavigate } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { Button } from "../components/common";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-semibold text-gray-900 mt-4 mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Button
          onClick={() => navigate("/")}
          variant="primary"
          size="lg"
          icon={<IoHome size={20} />}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
