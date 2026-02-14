import React, { useState } from "react";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import "./uiStyles.css";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Select({ value, onChange, children, className }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (val) => {
    onChange(val);
    setOpen(false);
  };

  return (
    <div className={cn("select-container", className)}>
      <SelectTrigger onClick={() => setOpen(!open)}>
        <SelectValue>{value || "Select an option"}</SelectValue>
      </SelectTrigger>

      {open && (
        <SelectContent>
          <SelectScrollUpButton />
          <div className="select-scroll">
            {React.Children.map(children, (child) =>
              React.cloneElement(child, { onSelect: handleSelect, currentValue: value })
            )}
          </div>
          <SelectScrollDownButton />
        </SelectContent>
      )}
    </div>
  );
}

function SelectGroup({ children }) {
  return <div className="select-group">{children}</div>;
}

function SelectValue({ children }) {
  return <span className="flex-1">{children}</span>;
}

function SelectTrigger({ children, className, ...props }) {
  return (
    <button type="button" className={cn("select-trigger", className)} {...props}>
      {children}
      <ChevronDownIcon className="select-trigger-icon" />
    </button>
  );
}

function SelectContent({ children, className }) {
  return <div className={cn("select-content", className)}>{children}</div>;
}

function SelectLabel({ children, className }) {
  return <div className={cn("select-label", className)}>{children}</div>;
}

function SelectItem({ value, children, onSelect, currentValue, className }) {
  return (
    <div
      className={cn("select-item", className)}
      onClick={() => onSelect(value)}
    >
      <span className="select-item-check">
        {currentValue === value && <CheckIcon className="size-4" />}
      </span>
      {children}
    </div>
  );
}

function SelectSeparator({ className }) {
  return <div className={cn("select-separator", className)} />;
}

function SelectScrollUpButton({ className }) {
  return (
    <div className={cn("select-scroll-btn", className)}>
      <ChevronUpIcon className="select-scroll-btn-icon" />
    </div>
  );
}

function SelectScrollDownButton({ className }) {
  return (
    <div className={cn("select-scroll-btn", className)}>
      <ChevronDownIcon className="select-scroll-btn-icon" />
    </div>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
