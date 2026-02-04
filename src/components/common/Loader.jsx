import clsx from "clsx";

const Loader = ({ size = "md", text = "Loading..." }) => {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div
        className={clsx(
          "animate-spin rounded-full border-4 border-gray-200 border-t-blue-600",
          sizes[size],
        )}
      />
      {text && <p className="mt-4 text-gray-600 text-sm">{text}</p>}
    </div>
  );
};

export default Loader;
