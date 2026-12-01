
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { buttonStyles } from "./Button.css";

export interface ButtonProps
  extends Omit<React.ComponentPropsWithoutRef<"button">, "size"> {
  variant?: "primary" | "secondary" | "outline" | "destructive" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      asChild = false,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const combinedClassName = [
      buttonStyles({ variant, size, fullWidth }),
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (asChild) {
      return (
        <Slot
          className={combinedClassName}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        className={combinedClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
