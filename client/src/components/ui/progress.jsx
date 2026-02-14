// src/components/ui/progress.jsx
import React from "react";
import { cn } from "../../utils/cn";
import "./uiStyles.css";

const Progress = React.forwardRef(({ className, value = 0, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("progress", className)}
      {...props}
    >
      <div
        className="progress-bar"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
});

Progress.displayName = "Progress";

export { Progress };
