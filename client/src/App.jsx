import { useState } from "react";
import "./app.css";
import {
  LayoutDashboard,
  Calendar,
  ListTodo,
  Target,
  Lightbulb,
  BarChart3,
  Settings,
  User,
} from "lucide-react";

// Import your screen components
import DashboardScreen from "./pages/dashboardScreen/DashboardScreen";
import GoalsScreen from "./pages/goalsScreen/GoalsScreen";
import ScheduleScreen from "./pages/scheduleScreen/ScheduleScreen";
import TasksScreen from "./pages/tasksScreen/TasksScreen";

import  RecommendationsScreen from "./pages/recommendationsScreen/RecommendationsScreen";

import AnalyticsScreen from "./pages/analyticsScreen/AnalyticsScreen";

import SettingsScreen from "./pages/settingsScreen/SettingsScreen";


// Placeholder components for unimplemented screens






export default function App() {
  const [currentScreen, setCurrentScreen] = useState("dashboard");
  const [sidebarOpen] = useState(true);

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "tasks", label: "Tasks", icon: ListTodo },
    { id: "goals", label: "Goals", icon: Target },
    { id: "recommendations", label: "Recommendations", icon: Lightbulb },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const renderScreen = () => {
    switch (currentScreen) {
      case "dashboard":
        return <DashboardScreen />;
      case "schedule":
        return <ScheduleScreen />;
      case "tasks":
        return <TasksScreen />;
      case "goals":
        return <GoalsScreen />;
      case "recommendations":
        return <RecommendationsScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "settings":
        return <SettingsScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        {/* Logo */}
        <div className="logo-section">
          <div className="logo-container">
            <div className="logo-icon">
              <Target />
            </div>
            <div className="logo-text">
              <h1>TimeFlow</h1>
              <p>Optimize Your Life</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`nav-button ${
                  isActive ? "nav-button-active" : "nav-button-inactive"
                }`}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="user-section">
          <div className="user-profile">
            <div className="user-avatar">
              <User />
            </div>
            <div className="user-info">
              <div className="user-name">John Doe</div>
              <div className="user-email">john@example.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">{renderScreen()}</main>
    </div>
  );
}