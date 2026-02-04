import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import clsx from "clsx";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const ExcelLayout = () => {
  const { sidebarOpen } = useSelector((state) => state.ui);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar />

      {/* Main content */}
      <main
        className={clsx(
          "transition-all duration-300 pt-[57px]",
          sidebarOpen ? "ml-64" : "ml-0",
        )}
      >
        <div className="h-[calc(100vh-57px)] overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ExcelLayout;
