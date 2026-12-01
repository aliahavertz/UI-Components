
import * as React from "react";
import {
  selectContainerStyles,
  selectStyles,
  labelStyles,
} from "./Select.css";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.ComponentPropsWithoutRef<"select">, "size"> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      placeholder = "Select an option",
      size = "md",
      fullWidth = false,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const selectId = id ?? React.useId();

    return (
      <div className={selectContainerStyles({ fullWidth })}>
        {label && (
          <label htmlFor={selectId} className={labelStyles}>
            {label}
          </label>
        )}

        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          className={`${selectStyles({ size, disabled: !!disabled })} ${className ?? ""}`}
          defaultValue={props.defaultValue ?? ""}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;
