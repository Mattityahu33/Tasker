
import React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import "./uiStyles.css";

function Separator({ className = "", orientation = "horizontal", decorative = true, ...props }) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator-root"
      decorative={decorative}
      orientation={orientation}
      className={`separator-root ${className}`}
      {...props}
    />
  );
}

export { Separator };
