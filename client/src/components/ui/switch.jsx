
import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import "./uiStyles.css";

function Switch({ className = "", ...props }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={`switch-root ${className}`}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
