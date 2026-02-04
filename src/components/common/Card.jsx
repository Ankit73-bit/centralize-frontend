import clsx from "clsx";

const Card = ({
  children,
  className = "",
  padding = "md",
  hover = false,
  ...props
}) => {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      {...props}
      className={clsx(
        "bg-white rounded-lg shadow-sm border border-gray-200",
        paddings[padding],
        hover && "transition-shadow hover:shadow-md",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Card;
