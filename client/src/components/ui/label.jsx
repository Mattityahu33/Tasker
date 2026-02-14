
import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import "./uiStyles.css";

function Label({ className = "", ...props }) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={`label ${className}`}
      {...props}
    />
  );
}

export { Label };
