
import { style } from "@vanilla-extract/css";
import { vars } from "../../styles/theme.css";

export const headerStyles = style({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.spacing.md,
  padding: `${vars.spacing.md} ${vars.spacing.lg}`,
  backgroundColor: vars.color.background,
  borderBottom: `1px solid ${vars.color.border}`,
  boxSizing: "border-box",
  flexWrap: "wrap",
});

export const brandStyles = style({
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  minWidth: 0,
});

export const logoStyles = style({
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  cursor: "pointer",
});

export const textContainerStyles = style({
  minWidth: 0,
});

export const titleStyles = style({
  fontSize: "18px",
  fontWeight: 700,
  color: vars.color.text,
  margin: 0,
});

export const subtitleStyles = style({
  fontSize: "13px",
  color: vars.color.muted,
  margin: 0,
});

export const actionsStyles = style({
  display: "flex",
  alignItems: "center",
  gap: vars.spacing.sm,
  flexWrap: "wrap",
});
