
import { recipe } from "@vanilla-extract/recipes";
import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const checkboxContainerStyles = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    gap: vars.spacing.xs,
  },
  variants: {
    fullWidth: {
      true: { width: "100%" },
      false: { width: "auto" },
    },
  },
  defaultVariants: {
    fullWidth: false,
  },
});

export const checkboxStyles = style({
  display: "flex",
  alignItems: "flex-start",
  gap: vars.spacing.sm,
});

export const checkboxInputStyles = recipe({
  base: {
    appearance: "none",
    flexShrink: 0,
    boxSizing: "border-box",
    margin: "2px 0 0",
    padding: 0,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius.sm,
    backgroundColor: vars.color.background,
    cursor: "pointer",
    position: "relative",
    transition: "all 0.2s ease",
    selectors: {
      "&:checked": {
        backgroundColor: vars.color.primary,
        borderColor: vars.color.primary,
      },
      "&:checked::after": {
        content: '""',
        position: "absolute",
        left: "30%",
        top: "10%",
        width: "30%",
        height: "55%",
        border: "solid white",
        borderWidth: "0 2px 2px 0",
        transform: "rotate(45deg)",
      },
      "&:focus-visible": {
        outline: `3px solid ${vars.color.primary}30`,
        outlineOffset: "2px",
      },
      "&:disabled": {
        backgroundColor: vars.color.surface,
        borderColor: vars.color.border,
        cursor: "not-allowed",
        opacity: 0.6,
      },
      "&:checked:disabled": {
        backgroundColor: vars.color.secondary,
      },
    },
  },
  variants: {
    size: {
      sm: { width: "14px", height: "14px" },
      md: { width: "18px", height: "18px" },
      lg: { width: "22px", height: "22px" },
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const labelStyles = style({
  fontSize: "14px",
  fontWeight: 500,
  color: vars.color.text,
  cursor: "pointer",
  lineHeight: 1.5,
});

export const descriptionStyles = style({
  marginLeft: "26px",
  fontSize: "12px",
  color: vars.color.muted,
  lineHeight: 1.5,
});

export const errorStyles = style({
  marginLeft: "26px",
  fontSize: "12px",
  color: vars.color.danger,
  lineHeight: 1.5,
});
