import React from "react";
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className = "",
  ...props
}: ButtonProps) => {
  // Base classes for all button variants
  const baseClasses =
    "inline-flex items-center justify-center rounded-[6px] font-inter-medium transition-all";

  // Classes based on variant
  const variantClasses = {
    primary: "bg-[#E49856] text-white hover:bg-[#d38346]",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    outline: "border text-sm text-[#4F4F4F] border-[#E0E0E0]",
    ghost: "p-0 bg-transparent text-gray-700 hover:bg-gray-100"
  };

  // Classes based on size
  const sizeClasses = {
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-4 py-2",
    lg: "text-lg px-6 py-3",
    link: "text-lg p-0"
  };

  // Disabled and loading states
  const stateClasses =
    disabled || isLoading ? "opacity-70 cursor-not-allowed" : "cursor-pointer";

  // Full width class
  const widthClass = fullWidth ? "w-full" : "";

  // Combining all classes
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${stateClasses} ${widthClass} ${className}`;

  // Icon spacing
  const iconSpacing = children
    ? iconPosition === "left"
      ? "mr-2"
      : "ml-2"
    : "";

  return (
    <button
      className={buttonClasses}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block animate-spin mr-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </span>
      ) : (
        icon &&
        iconPosition === "left" && <span className={iconSpacing}>{icon}</span>
      )}
      {children}
      {!isLoading && icon && iconPosition === "right" && (
        <span className={iconSpacing}>{icon}</span>
      )}
    </button>
  );
};
