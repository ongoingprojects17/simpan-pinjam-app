// Design Tokens untuk konsistensi UI
export const DESIGN_TOKENS = {
  // Colors
  colors: {
    primary: {
      50: "#f0f9ff",
      500: "#0ea5e9",
      600: "#0284c7",
    },
    success: {
      500: "#22c55e",
      600: "#16a34a",
    },
    warning: {
      500: "#f59e0b",
      600: "#d97706",
    },
    error: {
      500: "#ef4444",
      600: "#dc2626",
    },
  },

  // Spacing
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
  },

  // Border Radius
  borderRadius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    "2xl": "1.5rem",
  },

  // Shadows
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  },

  // Animation
  animation: {
    duration: {
      fast: "150ms",
      normal: "300ms",
      slow: "500ms",
    },
    easing: {
      ease: "cubic-bezier(0.4, 0, 0.2, 1)",
      easeIn: "cubic-bezier(0.4, 0, 1, 1)",
      easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    },
  },
};

// Status Colors Mapping
export const STATUS_COLORS = {
  active: {
    bg: "bg-success-50",
    text: "text-success-700",
    border: "border-success-200",
  },
  inactive: {
    bg: "bg-secondary-50",
    text: "text-secondary-700",
    border: "border-secondary-200",
  },
  pending: {
    bg: "bg-warning-50",
    text: "text-warning-700",
    border: "border-warning-200",
  },
  rejected: {
    bg: "bg-error-50",
    text: "text-error-700",
    border: "border-error-200",
  },
  suspended: {
    bg: "bg-error-50",
    text: "text-error-700",
    border: "border-error-200",
  },
  lunas: {
    bg: "bg-success-50",
    text: "text-success-700",
    border: "border-success-200",
  },
};

// Icon Sizes
export const ICON_SIZES = {
  xs: "w-4 h-4",
  sm: "w-5 h-5",
  md: "w-6 h-6",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
};
