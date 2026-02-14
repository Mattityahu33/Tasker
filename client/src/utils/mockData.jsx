// client/src/utils/mockData.jsx
import { Task, Goal, TimeBlock, Recommendation } from "../types/types";

// Now you can reference those runtime exports in code


// Generate mock time blocks for today
export const generateMockSchedule = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return [
    {
      id: "sleep-1",
      type: "sleep",
      startTime: new Date(today.getTime()),
      endTime: new Date(today.getTime() + 7 * 60 * 60 * 1000), // 7 AM
      title: "Sleep",
    },
    {
      id: "free-1",
      type: "free",
      startTime: new Date(today.getTime() + 7 * 60 * 60 * 1000), // 7 AM
      endTime: new Date(today.getTime() + 9 * 60 * 60 * 1000), // 9 AM
      title: "Morning Free Time",
      status: "available",
    },
    {
      id: "shift-1",
      type: "shift",
      startTime: new Date(today.getTime() + 9 * 60 * 60 * 1000), // 9 AM
      endTime: new Date(today.getTime() + 13 * 60 * 60 * 1000), // 1 PM
      title: "Work Shift",
    },
    {
      id: "free-2",
      type: "free",
      startTime: new Date(today.getTime() + 13 * 60 * 60 * 1000), // 1 PM
      endTime: new Date(today.getTime() + 14 * 60 * 60 * 1000), // 2 PM
      title: "Lunch Break",
      status: "available",
    },
    {
      id: "shift-2",
      type: "shift",
      startTime: new Date(today.getTime() + 14 * 60 * 60 * 1000), // 2 PM
      endTime: new Date(today.getTime() + 18 * 60 * 60 * 1000), // 6 PM
      title: "Work Shift",
    },
    {
      id: "free-3",
      type: "free",
      startTime: new Date(today.getTime() + 18 * 60 * 60 * 1000), // 6 PM
      endTime: new Date(today.getTime() + 22 * 60 * 60 * 1000), // 10 PM
      title: "Evening Free Time",
      status: "available",
    },
    {
      id: "sleep-2",
      type: "sleep",
      startTime: new Date(today.getTime() + 22 * 60 * 60 * 1000), // 10 PM
      endTime: new Date(today.getTime() + 24 * 60 * 60 * 1000), // Midnight
      title: "Sleep",
    },
  ];
};

export const mockTasks = [
  // Startup tasks
  {
    id: "t1",
    title: "Review product roadmap and prioritize features",
    domain: "Startup",
    duration: 45,
    energyLevel: "high",
    priority: "high",
    completed: false,
    description: "Go through the Q1 roadmap and reprioritize based on user feedback",
    tags: ["planning", "strategy"],
  },
  {
    id: "t2",
    title: "Update investor deck with latest metrics",
    domain: "Startup",
    duration: 60,
    energyLevel: "medium",
    priority: "medium",
    completed: false,
    tags: ["fundraising", "metrics"],
  },
  {
    id: "t3",
    title: "Research competitor analysis",
    domain: "Startup",
    duration: 30,
    energyLevel: "low",
    priority: "low",
    completed: true,
    tags: ["research"],
  },

  // Work tasks
  {
    id: "t4",
    title: "Complete code review for PR #234",
    domain: "Work",
    duration: 30,
    energyLevel: "medium",
    priority: "high",
    completed: false,
    tags: ["code-review", "development"],
  },
  {
    id: "t5",
    title: "Fix critical bug in authentication flow",
    domain: "Work",
    duration: 90,
    energyLevel: "high",
    priority: "high",
    completed: false,
    tags: ["bug-fix", "urgent"],
  },
  {
    id: "t6",
    title: "Update project documentation",
    domain: "Work",
    duration: 20,
    energyLevel: "low",
    priority: "low",
    completed: true,
    tags: ["documentation"],
  },

  // Education tasks
  {
    id: "t7",
    title: "Complete React Advanced Patterns module",
    domain: "Education",
    duration: 45,
    energyLevel: "high",
    priority: "medium",
    completed: false,
    tags: ["react", "learning"],
  },
  {
    id: "t8",
    title: "Review SQL joins and practice queries",
    domain: "Education",
    duration: 30,
    energyLevel: "medium",
    priority: "medium",
    completed: false,
    tags: ["sql", "database"],
  },
  {
    id: "t9",
    title: 'Read "Designing Data-Intensive Applications" - Chapter 3',
    domain: "Education",
    duration: 40,
    energyLevel: "low",
    priority: "low",
    completed: false,
    tags: ["reading", "system-design"],
  },

  // Financial tasks
  {
    id: "t10",
    title: "Review monthly budget and expenses",
    domain: "Financial",
    duration: 25,
    energyLevel: "low",
    priority: "high",
    completed: false,
    tags: ["budgeting", "review"],
  },
  {
    id: "t11",
    title: "Research investment opportunities in index funds",
    domain: "Financial",
    duration: 45,
    energyLevel: "medium",
    priority: "medium",
    completed: false,
    tags: ["investing", "research"],
  },
  {
    id: "t12",
    title: "Update retirement contribution calculations",
    domain: "Financial",
    duration: 20,
    energyLevel: "low",
    priority: "low",
    completed: true,
    tags: ["retirement", "planning"],
  },
];

export const mockGoals = [
  {
    id: "g1",
    title: "Launch MVP Product",
    domain: "Startup",
    description: "Build and launch the minimum viable product by Q2",
    progress: 65,
    targetDate: new Date("2026-06-30"),
    milestones: [
      { id: "m1", title: "Complete core features", completed: true },
      { id: "m2", title: "User testing with 10 beta users", completed: true },
      { id: "m3", title: "Implement feedback and polish UI", completed: false },
      { id: "m4", title: "Launch marketing campaign", completed: false },
    ],
  },
  {
    id: "g2",
    title: "Master Full-Stack Development",
    domain: "Education",
    description: "Become proficient in React, Node.js, and cloud infrastructure",
    progress: 42,
    targetDate: new Date("2026-12-31"),
    milestones: [
      { id: "m5", title: "Complete React advanced course", completed: false },
      { id: "m6", title: "Build 3 full-stack projects", completed: false },
      { id: "m7", title: "Learn AWS fundamentals", completed: false },
      { id: "m8", title: "Contribute to open-source projects", completed: false },
    ],
  },
  {
    id: "g3",
    title: "Senior Developer Promotion",
    domain: "Work",
    description: "Achieve senior developer role through technical leadership",
    progress: 58,
    targetDate: new Date("2026-09-01"),
    milestones: [
      { id: "m9", title: "Lead 2 major projects", completed: true },
      { id: "m10", title: "Mentor 3 junior developers", completed: true },
      { id: "m11", title: "Present at team tech talks", completed: false },
      { id: "m12", title: "Complete performance review cycle", completed: false },
    ],
  },
  {
    id: "g4",
    title: "Build Emergency Fund",
    domain: "Financial",
    description: "Save 6 months of living expenses in emergency fund",
    progress: 75,
    targetDate: new Date("2026-08-01"),
    milestones: [
      { id: "m13", title: "Save first $5,000", completed: true },
      { id: "m14", title: "Reach $10,000", completed: true },
      { id: "m15", title: "Reach $15,000", completed: true },
      { id: "m16", title: "Reach target $20,000", completed: false },
    ],
  },
];

export const mockRecommendations = [
  {
    id: "r1",
    taskId: "t8",
    reason:
      "You have 30 minutes of free time and medium energy - perfect for reviewing SQL concepts",
    goalId: "g2",
    score: 0.92,
  },
  {
    id: "r2",
    taskId: "t10",
    reason:
      "Financial review is high priority and requires low energy - ideal for end of day",
    goalId: "g4",
    score: 0.88,
  },
  {
    id: "r3",
    taskId: "t4",
    reason: "Code review is urgent and fits well in your afternoon free slot",
    goalId: "g3",
    score: 0.85,
  },
  {
    id: "r4",
    taskId: "t7",
    reason:
      "Evening free time is great for focused learning - make progress on your education goal",
    goalId: "g2",
    score: 0.82,
  },
];

export const mockAnalytics = {
  timeByDomain: {
    Startup: 180, // minutes this week
    Work: 420,
    Education: 150,
    Financial: 90,
  },
  completionRate: 68,
  streakDays: 12,
  weeklyProgress: [
    { date: "2026-01-06", completed: 8, total: 12 },
    { date: "2026-01-07", completed: 6, total: 10 },
    { date: "2026-01-08", completed: 9, total: 11 },
    { date: "2026-01-09", completed: 7, total: 9 },
    { date: "2026-01-10", completed: 10, total: 13 },
    { date: "2026-01-11", completed: 5, total: 8 },
    { date: "2026-01-12", completed: 4, total: 8 },
  ],
};

export const getDomainColor = (domain) => {
  const colors = {
    Startup: "bg-purple-500",
    Work: "bg-blue-500",
    Education: "bg-green-500",
    Financial: "bg-orange-500",
  };
  return colors[domain] || "bg-gray-400";
};

export const getDomainColorLight = (domain) => {
  const colors = {
    Startup: "bg-purple-100 text-purple-700 border-purple-200",
    Work: "bg-blue-100 text-blue-700 border-blue-200",
    Education: "bg-green-100 text-green-700 border-green-200",
    Financial: "bg-orange-100 text-orange-700 border-orange-200",
  };
  return colors[domain] || "bg-gray-100 text-gray-700 border-gray-200";
};
