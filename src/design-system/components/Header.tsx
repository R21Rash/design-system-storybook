import React from "react";
import "@/design-system/foundations/tokens.css";

export type HeaderProps = {
  title?: string;
  subtitle?: string;
  logo?: React.ReactNode;
  navigation?: React.ReactNode;
  navigationAriaLabel?: string;
  actions?: React.ReactNode;
  variant?: "default" | "subtle" | "transparent";
  size?: "sm" | "md" | "lg";
  sticky?: boolean;
  className?: string;
  containerClassName?: string;
};

const base =
  "w-full text-[var(--color-text)] " +
  "border-b border-transparent transition-colors";

const variantStyles = {
  default:
    "bg-[var(--color-bg)] border-[var(--color-border)] shadow-[0_1px_0_rgba(15,23,42,0.04)]",
  subtle: "bg-[var(--button-secondary-bg)] border-[var(--color-border)]",
  transparent: "bg-transparent border-transparent",
};

const sizeStyles = {
  sm: "h-12 px-[var(--space-4)]",
  md: "h-14 px-[var(--space-5)]",
  lg: "h-16 px-[var(--space-6)]",
};

export const Header = ({
  title,
  subtitle,
  logo,
  navigation,
  navigationAriaLabel = "Primary",
  actions,
  variant = "default",
  size = "md",
  sticky = false,
  className,
  containerClassName,
}: HeaderProps) => {
  const classNames = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    sticky ? "sticky top-0 z-20" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classNames} role="banner">
      <div
        className={[
          "mx-auto flex h-full w-full max-w-6xl items-center gap-4",
          containerClassName ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex min-w-0 items-center gap-3">
          {logo ? <div className="shrink-0">{logo}</div> : null}
          {title || subtitle ? (
            <div className="min-w-0">
              {title ? (
                <div className="truncate text-lg font-semibold">{title}</div>
              ) : null}
              {subtitle ? (
                <div className="truncate text-sm text-[var(--color-text-muted)]">
                  {subtitle}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 items-center gap-4">
          {navigation ? (
            <nav
              aria-label={navigationAriaLabel}
              className="hidden flex-1 items-center justify-center gap-4 text-sm text-[var(--color-text-muted)] md:flex"
            >
              {navigation}
            </nav>
          ) : (
            <div className="flex-1" />
          )}

          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      </div>
    </header>
  );
};

