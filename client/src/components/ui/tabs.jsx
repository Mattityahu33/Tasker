import React, { useState } from "react";
import "./uiStyles.css";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Tabs({ defaultValue, className, children }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <div className={cn("tabs", className)}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
}

function TabsList({ className, children, activeTab, setActiveTab }) {
  return (
    <div className={cn("tabs-list", className)}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
}

function TabsTrigger({ value, className, children, activeTab, setActiveTab }) {
  const isActive = activeTab === value;
  return (
    <button
      type="button"
      onClick={() => setActiveTab(value)}
      className={cn("tabs-trigger", isActive ? "active" : "", className)}
    >
      {children}
    </button>
  );
}

function TabsContent({ value, className, children, activeTab }) {
  if (activeTab !== value) return null;
  return <div className={cn("tabs-content", className)}>{children}</div>;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };