import './styles.css';
import { CheckCircle2, Circle, Calendar } from 'lucide-react';

export function GoalCard({ goal }) {
  const completedMilestones = goal.milestones.filter(m => m.completed).length;
  const totalMilestones = goal.milestones.length;

  const formatDate = (date) => {
    if (!date) return null;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Helper function to get domain class name
  const getDomainClass = (domain) => {
    switch(domain) {
      case 'health': return 'domain-indicator-health';
      case 'career': return 'domain-indicator-career';
      case 'financial': return 'domain-indicator-financial';
      case 'education': return 'domain-indicator-education';
      case 'personal': return 'domain-indicator-personal';
      default: return 'domain-indicator-health';
    }
  };

  return (
    <div className="goal-card">
      <div className="goal-header">
        <div className="goal-header-content">
          <div className="goal-title-row">
            <h3 className="goal-title">{goal.title}</h3>
            <div className={`domain-indicator ${getDomainClass(goal.domain)}`} />
          </div>
          <p className="goal-description">{goal.description}</p>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-label">Progress</span>
          <span className="progress-value">{goal.progress}%</span>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${goal.progress}%` }}
          />
        </div>
      </div>

      <div className="milestones-section">
        <div className="milestones-header">
          Milestones ({completedMilestones}/{totalMilestones})
        </div>
        {goal.milestones.map((milestone) => (
          <div key={milestone.id} className="milestone-item">
            {milestone.completed ? (
              <CheckCircle2 className="milestone-icon milestone-icon-completed" />
            ) : (
              <Circle className="milestone-icon milestone-icon-pending" />
            )}
            <span className={`milestone-text ${milestone.completed ? 'milestone-text-completed' : 'milestone-text-pending'}`}>
              {milestone.title}
            </span>
          </div>
        ))}
      </div>

      {goal.targetDate && (
        <div className="target-date">
          <Calendar className="target-date-icon" />
          <span>Target: {formatDate(goal.targetDate)}</span>
        </div>
      )}
    </div>
  );
}