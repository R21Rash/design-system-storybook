import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "../atoms/Input";

export type SearchBarProps = {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  className?: string;
  inputClassName?: string;
  showClear?: boolean;
};

export const SearchBar = ({
  value,
  defaultValue,
  placeholder = "Search...",
  size = "md",
  disabled,
  onChange,
  onSearch,
  onClear,
  className,
  inputClassName,
  showClear = true,
}: SearchBarProps) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(currentValue ?? "");
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalValue("");
    }
    onChange?.("");
    onClear?.();
  };

  return (
    <form
      role="search"
      className={cn("w-full", className)}
      onSubmit={handleSubmit}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={currentValue}
          onChange={handleChange}
          placeholder={placeholder}
          size={size}
          disabled={disabled}
          className={cn("pl-9 pr-9", inputClassName)}
        />
        {showClear && currentValue ? (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground"
            aria-label="Clear search"
            disabled={disabled}
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
    </form>
  );
};

