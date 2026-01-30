import React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.ComponentProps<"input"> & {
  size?: "sm" | "md" | "lg";
};

const sizeClasses: Record<NonNullable<InputProps["size"]>, string> = {
  sm: "h-9 text-sm px-3",
  md: "h-10 text-sm px-3",
  lg: "h-11 text-base px-4",
};

export const Input = ({ size = "md", className, ...props }: InputProps) => (
  <input
    className={cn(
      "w-full rounded-md border border-input bg-background text-foreground shadow-xs",
      "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2",
      "focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      "disabled:cursor-not-allowed disabled:opacity-60",
      sizeClasses[size],
      className
    )}
    {...props}
  />
);

