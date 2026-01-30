import React from "react";
import "@/design-system/foundations/tokens.css";

export type SidebarItem = {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string;
  active?: boolean;
};

export type SidebarProps = {
  title?: string;
  items: SidebarItem[];
  footer?: React.ReactNode;
  variant?: "default" | "subtle" | "dark";
  density?: "comfortable" | "compact";
  activeItemId?: string;
  onItemSelect?: (id: string) => void;
  ariaLabel?: string;
  className?: string;
};

const base = "flex h-full w-64 flex-col gap-4 p-4";

const variantStyles = {
  default:
    "bg-[var(--color-bg)] text-[var(--color-text)] border-r border-[var(--color-border)]",
  subtle:
    "bg-[var(--button-secondary-bg)] text-[var(--color-text)] border-r border-[var(--color-border)]",
  dark: "bg-[var(--color-secondary)] text-white border-r border-[var(--color-secondary)]",
};

const densityStyles = {
  comfortable: "py-2",
  compact: "py-1.5",
};

const itemIdleStyles = {
  default:
    "text-[var(--color-text-muted)] hover:bg-[var(--button-secondary-bg)] hover:text-[var(--color-text)]",
  subtle: "text-[var(--color-text-muted)] hover:bg-[var(--color-bg)]",
  dark: "text-white/80 hover:bg-white/10",
};

const itemActiveStyles = {
  default: "bg-[var(--button-secondary-bg)] text-[var(--color-text)]",
  subtle: "bg-[var(--color-bg)] text-[var(--color-text)]",
  dark: "bg-white/15 text-white",
};

const badgeStyles = {
  default: "bg-[var(--button-secondary-bg)] text-[var(--color-text)]",
  subtle: "bg-[var(--color-bg)] text-[var(--color-text)]",
  dark: "bg-white/20 text-white",
};

const focusRingOffsetStyles = {
  default: "focus-visible:ring-offset-[var(--color-bg)]",
  subtle: "focus-visible:ring-offset-[var(--button-secondary-bg)]",
  dark: "focus-visible:ring-offset-[var(--color-secondary)]",
};

export const Sidebar = ({
  title,
  items,
  footer,
  variant = "default",
  density = "comfortable",
  activeItemId,
  onItemSelect,
  ariaLabel,
  className,
}: SidebarProps) => {
  const containerClassName = [base, variantStyles[variant], className ?? ""]
    .filter(Boolean)
    .join(" ");

  const itemClassName = (isActive?: boolean) =>
    [
      "group flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 text-sm font-medium transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
      focusRingOffsetStyles[variant],
      densityStyles[density],
      isActive ? itemActiveStyles[variant] : itemIdleStyles[variant],
    ]
      .filter(Boolean)
      .join(" ");

  const badgeClassName = [
    "rounded-full px-2 py-0.5 text-xs font-semibold",
    badgeStyles[variant],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className={containerClassName}>
      <nav aria-label={ariaLabel ?? title ?? "Sidebar"}>
        {title ? (
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
            {title}
          </div>
        ) : null}

        <ul className="flex flex-1 flex-col gap-1" role="list">
          {items.map((item) => {
            const isActive =
              item.active ?? (activeItemId ? activeItemId === item.id : false);
            return (
              <li key={item.id}>
                {item.href ? (
                  <a
                    className={itemClassName(isActive)}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onItemSelect?.(item.id)}
                  >
                    {item.icon ? (
                      <span className="shrink-0">{item.icon}</span>
                    ) : null}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge ? (
                      <span className={badgeClassName}>{item.badge}</span>
                    ) : null}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={itemClassName(isActive)}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onItemSelect?.(item.id)}
                  >
                    {item.icon ? (
                      <span className="shrink-0">{item.icon}</span>
                    ) : null}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge ? (
                      <span className={badgeClassName}>{item.badge}</span>
                    ) : null}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        {footer ? <div className="mt-auto">{footer}</div> : null}
      </nav>
    </aside>
  );
};

