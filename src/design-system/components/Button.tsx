import React from "react";
import "@/design-system/foundations/tokens.css";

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
  "inline-flex items-center justify-center rounded-[var(--button-radius)] font-medium transition " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles = {
  primary:
    "bg-[var(--button-primary-bg)] text-[var(--button-primary-fg)] hover:bg-[var(--button-primary-bg-hover)] focus-visible:ring-[var(--button-primary-ring)]",
  secondary:
    "bg-[var(--button-secondary-bg)] text-[var(--button-secondary-fg)] hover:bg-[var(--button-secondary-bg-hover)] focus-visible:ring-[var(--button-secondary-ring)]",
  ghost:
    "bg-[var(--button-ghost-bg)] text-[var(--button-ghost-fg)] hover:bg-[var(--button-ghost-bg-hover)] focus-visible:ring-[var(--button-ghost-ring)]",
  danger:
    "bg-[var(--button-danger-bg)] text-[var(--button-danger-fg)] hover:bg-[var(--button-danger-bg-hover)] focus-visible:ring-[var(--button-danger-ring)]",
};
const sizeStyles = {
  sm: "h-[var(--button-h-sm)] px-[var(--button-px-sm)] text-sm",
  md: "h-[var(--button-h-md)] px-[var(--button-px-md)] text-sm",
  lg: "h-[var(--button-h-lg)] px-[var(--button-px-lg)] text-base",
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

      {children ? <span>{children}</span> : null}

      {!loading && rightIcon ? (
        <span className="ml-2 shrink-0">{rightIcon}</span>
      ) : null}
    </button>
  );
};
