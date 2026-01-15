import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  variant: "primary" | "secondary" | "ghost" | "danger";
  size: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  ariaLabel?: string;
};

const base =
  "inline-flex items-center justify-center rounded-md font-medium transition " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-600",
  secondary:
    "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-400",
  ghost:
    "bg-transparent text-gray-900 hover:bg-gray-100 focus-visible:ring-gray-400",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600",
};

const sizeStyles = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

export const Button = ({
  children,
  variant,
  size,
  disabled,
  loading,
  type = "button",
  onClick,
  leftIcon,
  rightIcon,
  fullWidth,
  ariaLabel,
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  // Icon-only check (accessibility habit)
  const hasText = React.Children.count(children) > 0;
  const isIconOnly = !hasText && (leftIcon || rightIcon);
  if (isIconOnly && !ariaLabel) {
    // Not crashing the app; just warning in dev
    console.warn("Button: ariaLabel is required for icon-only buttons.");
  }

  const className = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? "w-full" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={className}
      disabled={isDisabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : leftIcon ? (
        <span className="mr-2 shrink-0">{leftIcon}</span>
      ) : null}

      <span>{children}</span>

      {!loading && rightIcon ? (
        <span className="ml-2 shrink-0">{rightIcon}</span>
      ) : null}
    </button>
  );
};
