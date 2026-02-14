import { useState } from 'react';
import { RecommendationCard } from '../../components/RecommendationCard';
import { mockRecommendations, mockTasks, mockGoals } from '../../utils/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Sparkles, RefreshCw } from 'lucide-react';
import { Button } from '../../components/ui/button';
import './RecommendationsScreen.css';

export default function RecommendationsScreen() {
  const [recommendations, setRecommendations] = useState(mockRecommendations);

  const handleAccept = (recId) => {
    console.log('Accept recommendation:', recId);
    setRecommendations(recommendations.filter(r => r.id !== recId));
  };

  const handleDismiss = (recId) => {
    console.log('Dismiss recommendation:', recId);
    setRecommendations(recommendations.filter(r => r.id !== recId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="header-container">
        <div>
          <h1 className="header-title">Smart Recommendations</h1>
          <p className="header-subtitle">
            AI-powered task suggestions based on your schedule and goals
          </p>
        </div>
        <Button variant="outline" className="refresh-button">
          <RefreshCw className="refresh-icon" />
          Refresh
        </Button>
      </div>

      {/* Recommendation Summary */}
      <Card className="summary-card">
        <CardHeader className="summary-header">
          <div className="flex items-center gap-2">
            <Sparkles className="sparkle-icon" />
            <CardTitle className="summary-title">Today's Recommendations</CardTitle>
          </div>
          <CardDescription className="summary-description">
            We've analyzed your schedule and found {recommendations.length} optimal task suggestions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-value">{recommendations.length}</div>
              <div className="stat-label">Active Suggestions</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">4h 15m</div>
              <div className="stat-label">Available Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">92%</div>
              <div className="stat-label">Avg Match Score</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations List */}
      <div className="recommendations-list">
        {recommendations.length === 0 ? (
          <Card>
            <CardContent className="empty-state">
              <Sparkles className="empty-icon" />
              <h3 className="empty-title">No Recommendations Available</h3>
              <p className="empty-description">
                All caught up! Check back later for new suggestions.
              </p>
              <Button variant="outline" className="refresh-button">
                <RefreshCw className="refresh-icon" />
                Refresh Recommendations
              </Button>
            </CardContent>
          </Card>
        ) : (
          recommendations.map(rec => {
            const task = mockTasks.find(t => t.id === rec.taskId);
            const goal = mockGoals.find(g => g.id === rec.goalId);
            
            if (!task) return null;
            
            return (
              <RecommendationCard
                key={rec.id}
                recommendation={rec}
                task={task}
                goal={goal}
                onAccept={handleAccept}
                onDismiss={handleDismiss}
              />
            );
          })
        )}
      </div>

      {/* How It Works */}
      <Card className="how-it-works-card">
        <CardHeader className="how-it-works-header">
          <CardTitle className="how-it-works-title">How Recommendations Work</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="how-it-works-grid">
            <div>
              <div className="step-circle step-circle-blue">
                <span className="step-number step-number-blue">1</span>
              </div>
              <h4 className="step-title">Analyze Your Schedule</h4>
              <p className="step-description">
                We identify your free time blocks and assess your energy levels throughout the day
              </p>
            </div>
            
            <div>
              <div className="step-circle step-circle-green">
                <span className="step-number step-number-green">2</span>
              </div>
              <h4 className="step-title">Match Tasks & Goals</h4>
              <p className="step-description">
                Tasks are matched to time slots based on duration, energy requirements, and goal alignment
              </p>
            </div>
            
            <div>
              <div className="step-circle step-circle-purple">
                <span className="step-number step-number-purple">3</span>
              </div>
              <h4 className="step-title">Smart Prioritization</h4>
              <p className="step-description">
                Recommendations balance urgency, importance, and long-term goal progress
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}