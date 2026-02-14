"use client";

import React from "react";
import "./uiStyles.css";

function Input({ className = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={`input ${className}`}
      {...props}
    />
  );
}

export { Input };
