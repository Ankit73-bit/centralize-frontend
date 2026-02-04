import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IoMenu, IoClose, IoDocumentTextOutline } from "react-icons/io5";
import { toggleSidebar } from "../../store/slices/uiSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { sidebarOpen } = useSelector((state) => state.ui);

  // Only show sidebar toggle on Excel routes
  const showSidebarToggle = location.pathname.startsWith("/excel");

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 fixed top-0 left-0 right-0 z-40">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Sidebar toggle - only on Excel routes */}
          {showSidebarToggle && (
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
            </button>
          )}

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <IoDocumentTextOutline className="text-blue-600" size={28} />
            <span className="text-xl font-bold text-gray-900">
              Centralized Services
            </span>
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">File Processing Platform</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
