import React from "react";
import { cn } from "@/lib/utils";

export type CommonCardProps = {
  title?: string;
  description?: string;
  headerActions?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  variant?: "outlined" | "elevated" | "ghost";
  padding?: "sm" | "md" | "lg";
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
};

const variantClasses: Record<NonNullable<CommonCardProps["variant"]>, string> = {
  outlined: "border border-border bg-card text-card-foreground",
  elevated: "border border-transparent bg-card text-card-foreground shadow-md",
  ghost: "border border-transparent bg-transparent",
};

const paddingClasses: Record<NonNullable<CommonCardProps["padding"]>, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export const CommonCard = ({
  title,
  description,
  headerActions,
  footer,
  children,
  variant = "outlined",
  padding = "md",
  className,
  headerClassName,
  bodyClassName,
  footerClassName,
}: CommonCardProps) => {
  const baseId = React.useId();
  const titleId = title ? `${baseId}-title` : undefined;
  const descriptionId = description ? `${baseId}-description` : undefined;

  return (
    <section
      className={cn("rounded-lg", variantClasses[variant], className)}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      {title || description || headerActions ? (
        <div className={cn("flex items-start justify-between gap-4", paddingClasses[padding], headerClassName)}>
          <div className="min-w-0 space-y-1">
            {title ? (
              <h3 id={titleId} className="text-base font-semibold">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p id={descriptionId} className="text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {headerActions ? (
            <div className="shrink-0">{headerActions}</div>
          ) : null}
        </div>
      ) : null}

      {children ? (
        <div className={cn(paddingClasses[padding], bodyClassName)}>
          {children}
        </div>
      ) : null}

      {footer ? (
        <div
          className={cn(
            "border-t border-border",
            paddingClasses[padding],
            footerClassName
          )}
        >
          {footer}
        </div>
      ) : null}
    </section>
  );
};

