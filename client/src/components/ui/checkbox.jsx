import React, { useState } from "react";
import { CheckIcon } from "lucide-react";
import "./uiStyles.css";

export default function Checkbox({ className, checked: checkedProp, onChange, ...props }) {
  const [internalChecked, setInternalChecked] = useState(!!checkedProp);
  const isControlled = checkedProp !== undefined;
  const checked = isControlled ? checkedProp : internalChecked;

  const toggle = () => {
    if (!isControlled) {
      setInternalChecked(!checked);
    }
    if (onChange) {
      onChange(!checked);
    }
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={toggle}
      className={`checkbox ${checked ? "checked" : ""} ${className || ""}`}
      {...props}
    >
      {checked && <CheckIcon className="checkbox-icon" />}
    </button>
  );
}
