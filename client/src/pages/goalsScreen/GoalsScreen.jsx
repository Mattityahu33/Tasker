import { useState } from 'react';
import './GoalsScreen.css';
import { GoalCard } from '../../components/GoalCard';
import { Button } from "../../components/ui/button";
import { mockGoals } from "../../utils/mockData";
import { Plus, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function GoalsScreen() {
  const [goals] = useState(mockGoals);

  const getOverallProgress = () => {
    const total = goals.reduce((acc, goal) => acc + goal.progress, 0);
    return Math.round(total / goals.length);
  };

  const getActiveMilestones = () => {
    return goals.reduce((acc, goal) => {
      const pending = goal.milestones.filter(m => !m.completed).length;
      return acc + pending;
    }, 0);
  };

  const getCompletedMilestones = () => {
    return goals.reduce((acc, goal) => {
      const completed = goal.milestones.filter(m => m.completed).length;
      return acc + completed;
    }, 0);
  };

  return (
    <div className="goals-screen-container">
      {/* Header */}
      <div className="goals-header">
        <div>
          <h1>Goals & Progress</h1>
          <p>Track long-term goals and milestones across all domains</p>
        </div>
        <Button className="header-button">
          <Plus className="button-icon" />
          New Goal
        </Button>
      </div>

      {/* Overall Progress */}
      <Card className="overall-progress-card">
        <CardHeader>
          <div className="card-header-icon">
            <TrendingUp className="card-icon" />
            <CardTitle>Overall Progress</CardTitle>
          </div>
          <CardDescription>Your cumulative progress across all goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="progress-section">
            <div>
              <div className="progress-header">
                <span className="progress-label">Average Goal Completion</span>
                <span className="progress-value">{getOverallProgress()}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${getOverallProgress()}%` }}
                />
              </div>
            </div>
            
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-value">{goals.length}</div>
                <div className="stat-label">Active Goals</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{getCompletedMilestones()}</div>
                <div className="stat-label">Completed Milestones</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{getActiveMilestones()}</div>
                <div className="stat-label">Pending Milestones</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals Grid */}
      <div className="goals-grid">
        {goals.map(goal => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>

      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>This Week's Progress</CardTitle>
          <CardDescription>Milestones completed this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="weekly-summary">
            <div className="completed-milestone">
              <div className="milestone-details">
                <div className="milestone-title">Complete React advanced course</div>
                <div className="milestone-meta">Education • Jan 8, 2026</div>
              </div>
              <div className="milestone-check">
                <svg className="check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <div className="completed-milestone">
              <div className="milestone-details">
                <div className="milestone-title">Reach $15,000 in emergency fund</div>
                <div className="milestone-meta">Financial • Jan 10, 2026</div>
              </div>
              <div className="milestone-check">
                <svg className="check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
