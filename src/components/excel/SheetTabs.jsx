// import { useDispatch, useSelector } from "react-redux";
// import clsx from "clsx";
// import { setActiveSheet } from "../../store/slices/excelSlice";

// const SheetTabs = () => {
//   const dispatch = useDispatch();
//   const { excelData, activeSheetIndex } = useSelector((state) => state.excel);

//   if (!excelData || !excelData.sheets || excelData.sheets.length === 0) {
//     return null;
//   }

//   const handleSheetChange = (index) => {
//     dispatch(setActiveSheet(index));
//   };

//   return (
//     <div className="bg-white border-b border-gray-200">
//       <div className="flex items-center px-4 overflow-x-auto">
//         {excelData.sheets.map((sheet, index) => (
//           <button
//             key={sheet.id || index}
//             onClick={() => handleSheetChange(index)}
//             className={clsx(
//               "px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2",
//               activeSheetIndex === index
//                 ? "text-blue-600 border-blue-600 bg-blue-50"
//                 : "text-gray-600 border-transparent hover:text-gray-900 hover:bg-gray-50",
//             )}
//           >
//             {sheet.name}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SheetTabs;

"use client";

import { useDispatch, useSelector } from "react-redux";
import clsx from "clsx";
import { setActiveSheet } from "../../store/slices/excelSlice";

const SheetTabs = () => {
  const dispatch = useDispatch();
  const { excelData, activeSheetIndex } = useSelector((state) => state.excel);

  if (!excelData || !excelData.sheets || excelData.sheets.length === 0) {
    return null;
  }

  const handleSheetChange = (index) => {
    dispatch(setActiveSheet(index));
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="flex items-center px-4 overflow-x-auto gap-1">
        {excelData.sheets.map((sheet, index) => (
          <button
            key={sheet.id || index}
            onClick={() => handleSheetChange(index)}
            className={clsx(
              "px-4 py-3 text-sm font-medium whitespace-nowrap transition-all rounded-t-lg border-b-2 relative",
              activeSheetIndex === index
                ? "text-primary border-primary bg-muted font-semibold"
                : "text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/60",
            )}
          >
            <span className="flex items-center gap-2">
              {sheet.name}
              {activeSheetIndex === index && (
                <div className="absolute bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SheetTabs;
