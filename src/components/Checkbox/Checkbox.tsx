
import * as React from "react";
import {
  checkboxContainerStyles,
  checkboxStyles,
  checkboxInputStyles,
  labelStyles,
  descriptionStyles,
  errorStyles,
} from "./Checkbox.css";

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<"input">, "type" | "size"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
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
    const checkboxId = id ?? React.useId();

    const describedBy = [
      description ? `${checkboxId}-description` : null,
      errorMessage ? `${checkboxId}-error` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div className={checkboxContainerStyles({ fullWidth })}>
        <div className={checkboxStyles}>
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={!!errorMessage}
            aria-describedby={describedBy}
            className={[
              checkboxInputStyles({ size }),
              className,
            ].filter(Boolean).join(" ")}
            {...props}
          />

          {label && (
            <label htmlFor={checkboxId} className={labelStyles}>
              {label}
            </label>
          )}
        </div>

        {description && (
          <span
            id={`${checkboxId}-description`}
            className={descriptionStyles}
          >
            {description}
          </span>
        )}

        {errorMessage && (
          <span
            id={`${checkboxId}-error`}
            className={errorStyles}
            role="alert"
          >
            {errorMessage}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
