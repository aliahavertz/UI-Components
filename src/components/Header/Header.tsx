
import * as React from "react";

import {
  headerStyles,
  brandStyles,
  logoStyles,
  textContainerStyles,
  titleStyles,
  subtitleStyles,
  actionsStyles,
} from "./Header.css";

export interface HeaderProps {
  logo?: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onLogoClick?: () => void;
  className?: string;
}

export const Header = React.forwardRef<HTMLElement, HeaderProps>(
  (
    {
      logo,
      title = "My Application",
      subtitle,
      actions,
      onLogoClick,
      className,
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        className={[headerStyles, className].filter(Boolean).join(" ")}
      >
        <div className={brandStyles}>
          {logo && (
            <div
              className={logoStyles}
              onClick={onLogoClick}
              role={onLogoClick ? "button" : undefined}
              tabIndex={onLogoClick ? 0 : undefined}
              onKeyDown={(event) => {
                if (onLogoClick && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onLogoClick();
                }
              }}
            >
              {logo}
            </div>
          )}

          <div className={textContainerStyles}>
            <h1 className={titleStyles}>{title}</h1>
            {subtitle && <p className={subtitleStyles}>{subtitle}</p>}
          </div>
        </div>

        {actions && <div className={actionsStyles}>{actions}</div>}
      </header>
    );
  }
);

Header.displayName = "Header";

export default Header;
