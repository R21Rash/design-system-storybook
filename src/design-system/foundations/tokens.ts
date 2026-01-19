export const tokens = {
  color: {
    primary: "var(--color-primary)",
    primaryHover: "var(--color-primary-hover)",
    secondary: "var(--color-secondary)",
    danger: "var(--color-danger)",

    text: "var(--color-text)",
    textMuted: "var(--color-text-muted)",
    background: "var(--color-bg)",
    border: "var(--color-border)",
  },

  space: {
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
    5: "var(--space-5)",
    6: "var(--space-6)",
  },

  radius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
  },

  font: {
    sans: "var(--font-sans)",
  },
} as const;
