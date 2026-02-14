import React, { useEffect } from "react";
import './uiStyles.css';

/* ----------------------------- simple cn helper ---------------------------- */
function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

/* --------------------------- variant & size maps -------------------------- */
const VARIANT_CLASS = {
  default: "ui-btn--default",
  destructive: "ui-btn--destructive",
  outline: "ui-btn--outline",
  secondary: "ui-btn--secondary",
  ghost: "ui-btn--ghost",
  link: "ui-btn--link",
};

const SIZE_CLASS = {
  default: "ui-btn--size-default",
  sm: "ui-btn--size-sm",
  lg: "ui-btn--size-lg",
  icon: "ui-btn--size-icon",
};

/* ------------------------------- Button API ------------------------------- */
/**
 * Props:
 * - variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
 * - size: "default" | "sm" | "lg" | "icon"
 * - asChild: boolean (if true, renders a span wrapper so you can pass an <a> or other element)
 * - className: additional classes
 * - ...props: any native button props (onClick, disabled, type, etc.)
 */
export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}) {
  useEffect(() => {
    // Ensure CSS is loaded (though it's imported via import)
    // This keeps the original useEffect pattern but now just validates
    const styleTag = document.querySelector('[data-ui-button-styles]');
    if (!styleTag) {
      console.warn('Button CSS not loaded. Make sure Button.css is imported.');
    }
  }, []);

  const hasLeading = React.Children.toArray(children)[0]?.type === "svg" || false;
  const hasTrailing =
    React.Children.toArray(children).slice(-1)[0]?.type === "svg" || false;

  const base = "ui-btn";
  const classes = cn(
    base,
    VARIANT_CLASS[variant] || VARIANT_CLASS.default,
    SIZE_CLASS[size] || SIZE_CLASS.default,
    hasLeading ? "ui-btn--has-leading" : "",
    hasTrailing ? "ui-btn--has-trailing" : "",
    className || ""
  );

  // If asChild is true, render a span wrapper so user can pass an <a> or custom element inside.
  // This avoids requiring @radix-ui/react-slot.
  if (asChild) {
    return (
      <span data-slot="button" className={classes} {...props}>
        {children}
      </span>
    );
  }

  return (
    <button data-slot="button" className={classes} {...props}>
      {children}
    </button>
  );
}

/* default export optional */
export default Button;