
import { recipe } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const fieldContainerStyles = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    gap: vars.spacing.xs,
  },

  variants: {
    fullWidth: {
      true: {
        width: "100%",
      },
      false: {
        width: "auto",
      },
    },
  },

  defaultVariants: {
    fullWidth: false,
  },
});

export const inputStyles = recipe({
  base: {
    width: "100%",
    boxSizing: "border-box",
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius.md,
    backgroundColor: vars.color.background,
    color: vars.color.text,
    fontFamily: "inherit",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",

    selectors: {
      "&::placeholder": {
        color: vars.color.muted,
      },

      "&:focus": {
        borderColor: vars.color.primary,
        boxShadow: `0 0 0 3px ${vars.color.primary}20`,
      },

      "&:disabled": {
        backgroundColor: vars.color.surface,
        cursor: "not-allowed",
        opacity: 0.6,
      },
    },
  },

  variants: {
    size: {
      sm: {
        padding: "6px 10px",
        fontSize: "12px",
      },
      md: {
        padding: "10px 12px",
        fontSize: "14px",
      },
      lg: {
        padding: "14px 14px",
        fontSize: "16px",
      },
    },

    error: {
      true: {
        borderColor: vars.color.danger,
      },
      false: {},
    },

    disabled: {
      true: {},
      false: {},
    },
  },

  defaultVariants: {
    size: "md",
    error: false,
    disabled: false,
  },
});

export const helperTextStyles = style({
  fontSize: "12px",
  color: vars.color.muted,
  lineHeight: 1.5,
});

export const errorTextStyles = style({
  fontSize: "12px",
  color: vars.color.danger,
  lineHeight: 1.5,
});
