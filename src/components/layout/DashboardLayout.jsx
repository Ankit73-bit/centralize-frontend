import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Main content - Full width, no sidebar */}
      <main className="pt-[57px]">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
