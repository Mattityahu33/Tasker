import React from "react";
import { Slot } from "@radix-ui/react-slot";
import './uiStyles.css';

// simple utility to merge class names
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Badge({ 
  className, 
  variant = "default", 
  asChild = false, 
  children,
  ...props 
}) {
  const Comp = asChild ? Slot : "span";
  
  // Map variant to CSS class
  const variantClass = `badge-${variant}`;
  
  return (
    <Comp
      data-slot="badge"
      className={cn("badge", variantClass, className)}
      {...props}
    >
      {children}
    </Comp>
  );
}