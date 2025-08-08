const Button = ({
  types = "btn",
  children, // Changed from 'child' to standard 'children' prop
  className = "py-3 px-4 ",
  variant = "primary", // Added variant system
  disabled = false,
  ...props
}) => {
  // Base classes that apply to all buttons
  const baseClasses = "";

  // Variant classes
  const variants = {
    primary: "bg-[#EC6608] hover:bg-[#EC6608]/80 text-white",
    "outline-primary":
      "border border-[#EC6608] text-[#EC6608] hover:bg-[#EC6608] hover:text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    disabled: "bg-gray-300 text-gray-500 cursor-not-allowed",
  };

  return (
    <>
      {types === "btn" && (
        <button
          className={`rounded cursor-pointer transition-all ease duration-150 
      ${baseClasses} ${variants[variant]} ${
            disabled ? variants.disabled : ""
          } ${className}`}
          disabled={disabled}
          {...props}
        >
          {children}
        </button>
      )}
      {types === "btn-link" && (
        <a
          className={`rounded cursor-pointer transition-all ease duration-150 
      ${baseClasses} ${variants[variant]} ${
            disabled ? variants.disabled : ""
          } ${className}`}
          disabled={disabled}
          {...props}
        >
          {children}
        </a>
      )}
    </>
  );
};

export default Button;
