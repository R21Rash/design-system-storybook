import React from "react";
import "@/design-system/foundations/tokens.css";

export type PageProps = {
  title?: string;
  description?: string;
  breadcrumbs?: React.ReactNode;
  actions?: React.ReactNode;
  header?: React.ReactNode;
  sidebar?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  variant?: "standard" | "centered" | "full";
  className?: string;
  contentClassName?: string;
  mainClassName?: string;
};

const containerStyles = {
  standard: "max-w-6xl",
  centered: "max-w-3xl",
  full: "max-w-none",
};

const paddingStyles = {
  standard: "px-6 py-8",
  centered: "px-6 py-10",
  full: "px-6 py-8",
};

export const Page = ({
  title,
  description,
  breadcrumbs,
  actions,
  header,
  sidebar,
  footer,
  children,
  variant = "standard",
  className,
  contentClassName,
  mainClassName,
}: PageProps) => {
  const baseId = React.useId();
  const titleId = title ? `${baseId}-title` : undefined;
  const descriptionId = description ? `${baseId}-description` : undefined;
  const hasIntro = title || description || actions || breadcrumbs;
  const containerClassName = [
    "mx-auto w-full",
    containerStyles[variant],
    paddingStyles[variant],
    className ?? "",
    contentClassName ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {header}
      <div className={containerClassName}>
        {hasIntro ? (
          <div className="mb-6 flex flex-col gap-3 border-b border-[var(--color-border)] pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 space-y-2">
                {breadcrumbs ? <div>{breadcrumbs}</div> : null}
                {title ? (
                  <h1 id={titleId} className="text-2xl font-semibold">
                    {title}
                  </h1>
                ) : null}
                {description ? (
                  <p
                    id={descriptionId}
                    className="mt-1 text-sm text-[var(--color-text-muted)]"
                  >
                    {description}
                  </p>
                ) : null}
              </div>
              {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
            </div>
          </div>
        ) : null}

        <div
          className={
            sidebar
              ? "grid gap-8 md:grid-cols-[240px_minmax(0,1fr)]"
              : undefined
          }
        >
          {sidebar ? <aside className="min-w-0">{sidebar}</aside> : null}
          <main
            className={["min-w-0 space-y-4", mainClassName ?? ""]
              .filter(Boolean)
              .join(" ")}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
          >
            {children}
          </main>
        </div>

        {footer ? (
          <div className="mt-8 border-t border-[var(--color-border)] pt-6">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
};

