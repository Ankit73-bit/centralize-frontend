import { Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Editor from "./pages/Editor";
import Converter from "./pages/Converter";
import NotFound from "./pages/NotFound";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";
// import ExcelLayout from "./components/layout/ExcelLayout";

function App() {
  return (
    <Routes>
      {/* Dashboard and Converter - No Sidebar */}
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/converter" element={<Converter />} />
      </Route>

      {/* Excel Editor - With Sidebar */}
      {/* <Route element={<ExcelLayout />}>
        <Route path="/excel/upload" element={<Home />} />
        <Route path="/excel/editor/:fileId" element={<Editor />} />
      </Route> */}

      {/* 404 - No Layout */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
