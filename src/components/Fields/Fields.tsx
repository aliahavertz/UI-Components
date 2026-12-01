
import * as React from "react";
import {
  fieldContainerStyles,
  inputStyles,
  helperTextStyles,
  errorTextStyles,
} from "./Fields.css";

export interface FieldsProps
  extends Omit<React.ComponentPropsWithoutRef<"input">, "size"> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Fields = React.forwardRef<HTMLInputElement, FieldsProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      size = "md",
      fullWidth = false,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? React.useId();

    return (
      <div
        className={fieldContainerStyles({ fullWidth })}
      >
        {label && (
          <label htmlFor={inputId}>
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={!!errorMessage}
          aria-describedby={
            errorMessage
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={`${inputStyles({ size, error: !!errorMessage, disabled: !!disabled })} ${className ?? ""}`}
          {...props}
        />

        {errorMessage ? (
          <span
            id={`${inputId}-error`}
            className={errorTextStyles}
            role="alert"
          >
            {errorMessage}
          </span>
        ) : helperText ? (
          <span
            id={`${inputId}-helper`}
            className={helperTextStyles}
          >
            {helperText}
          </span>
        ) : null}
      </div>
    );
  }
);

Fields.displayName = "Fields";

export default Fields;
