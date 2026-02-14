import React from "react";
import "./DashboardScreen.css";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "../../components/ui/card";
import { Progress } from "../../components/ui/progress";
import {
  mockGoals,
  mockTasks,
  mockAnalytics,
  generateMockSchedule,
} from "../../utils/mockData";
import {
  Calendar,
  CheckCircle2,
  Target,
  Clock,
  TrendingUp,
  Flame,
} from "lucide-react";
import { Button } from "../../components/ui/button";

export default function DashboardScreen() {
  const schedule = generateMockSchedule();
  const activeTasks = mockTasks.filter((t) => !t.completed);
  const completedToday = mockTasks.filter((t) => t.completed).length;
  const freeBlocks = schedule.filter((block) => block.type === "free");

  const totalFreeMinutes = freeBlocks.reduce((acc, block) => {
    const diff = block.endTime.getTime() - block.startTime.getTime();
    return acc + diff / (1000 * 60);
  }, 0);

  const upcomingGoals = mockGoals.slice(0, 3);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getScheduleBlockClass = (type) => {
    switch (type) {
      case "shift":
        return "schedule-block-slate";
      case "free":
        return "schedule-block-emerald";
      case "sleep":
        return "schedule-block-indigo";
      default:
        return "schedule-block-gray";
    }
  };

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <div className="dashboard-welcome">
        <h1>Welcome back, John! 👋</h1>
        <p>
          Here's your overview for{" "}
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats-grid">
        <Card className="stat-card stat-card-blue">
          <CardHeader className="stat-card-header">
            <div className="stat-card-icon">
              <Clock className="icon" />
              <CardDescription>Free Time Today</CardDescription>
            </div>
            <CardTitle>
              {Math.floor(totalFreeMinutes / 60)}h {Math.floor(totalFreeMinutes % 60)}m
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="stat-card stat-card-green">
          <CardHeader className="stat-card-header">
            <div className="stat-card-icon">
              <CheckCircle2 className="icon" />
              <CardDescription>Completed Today</CardDescription>
            </div>
            <CardTitle>{completedToday}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="stat-card stat-card-orange">
          <CardHeader className="stat-card-header">
            <div className="stat-card-icon">
              <Target className="icon" />
              <CardDescription>Active Tasks</CardDescription>
            </div>
            <CardTitle>{activeTasks.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="stat-card stat-card-purple">
          <CardHeader className="stat-card-header">
            <div className="stat-card-icon">
              <Flame className="icon" />
              <CardDescription>Current Streak</CardDescription>
            </div>
            <CardTitle>{mockAnalytics.streakDays} days</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="main-content-grid">
        {/* Today's Schedule */}
        <Card className="schedule-card">
          <CardHeader>
            <div className="card-header-flex">
              <div>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your time blocks for today</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                View Full
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="schedule-blocks-container">
              {schedule.slice(0, 6).map((block) => {
                const blockClass = getScheduleBlockClass(block.type);
                
                return (
                  <div
                    key={block.id}
                    className={`schedule-block ${blockClass}`}
                  >
                    <div className="schedule-block-content">
                      <div>
                        <div className="font-medium">{block.title}</div>
                        <div className="schedule-block-time">
                          {formatTime(block.startTime)} - {formatTime(block.endTime)}
                        </div>
                      </div>
                      {block.type === "free" && (
                        <span className="schedule-block-badge">
                          Available
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Priority Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Priority Tasks</CardTitle>
            <CardDescription>High-priority items for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="task-items-container">
              {activeTasks
                .filter((t) => t.priority === "high")
                .slice(0, 4)
                .map((task) => (
                  <div
                    key={task.id}
                    className="task-item"
                  >
                    <div className="task-item-content">
                      <div className="task-item-dot" />
                      <div className="task-item-details">
                        <div className="task-item-title">{task.title}</div>
                        <div className="task-item-meta">
                          {task.domain} • {task.duration} min
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Progress */}
      <Card>
        <CardHeader>
          <div className="card-header-flex">
            <div>
              <CardTitle>Active Goals</CardTitle>
              <CardDescription>Your current goal progress</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="goals-grid">
            {upcomingGoals.map((goal) => (
              <div key={goal.id} className="goal-item">
                <div className="goal-header">
                  <div>
                    <h4 className="goal-title">{goal.title}</h4>
                    <p className="goal-domain">{goal.domain}</p>
                  </div>
                  <span className="goal-progress">
                    {goal.progress}%
                  </span>
                </div>
                <div className="goal-progress-bar">
                  <div 
                    className="goal-progress-fill" 
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <div className="goal-milestones">
                  {goal.milestones.filter((m) => m.completed).length} of{" "}
                  {goal.milestones.length} milestones
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions & Insights */}
      <div className="quick-actions-grid">
        <Card>
          <CardHeader>
            <div className="card-header-icon">
              <Calendar className="card-icon" />
              <CardTitle>Quick Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button className="button-full" variant="outline">
                <Clock className="button-icon" />
                Add Work Shift
              </Button>
              <Button className="button-full" variant="outline">
                <Target className="button-icon" />
                Create New Goal
              </Button>
              <Button className="button-full" variant="outline">
                <CheckCircle2 className="button-icon" />
                Add Quick Task
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="card-header-icon">
              <TrendingUp className="card-icon" />
              <CardTitle>This Week's Insight</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="insight-text">
                You're most productive in the morning! Your completion rate is{" "}
                <strong>85%</strong> for tasks scheduled between 7-9 AM.
              </p>
              <div className="insight-tip">
                <p>
                  💡 <strong>Tip:</strong> Schedule your most important tasks
                  during your morning free time blocks.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}