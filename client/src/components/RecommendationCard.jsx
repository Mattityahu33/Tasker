import { Button } from './ui/button';
import { Lightbulb, Target, Clock, X, Check } from 'lucide-react';
import { getDomainColorLight } from '../utils/mockData';
import './styles.css';

export function RecommendationCard({
  recommendation,
  task,
  goal,
  onAccept,
  onDismiss,
}) {
  // Get domain color classes dynamically
  const getDomainClass = (domain) => {
    const colorClass = getDomainColorLight(domain);
    // You might want to parse the colorClass string here or use inline styles
    // For now, we'll return it as is, but you may need to map it to specific CSS classes
    return colorClass;
  };

  return (
    <div className="recommendation-card">
      <div className="recommendation-content">
        <div className="icon-container">
          <Lightbulb className="lightbulb-icon" />
        </div>
        
        <div className="recommendation-details">
          <div className="recommendation-header">
            <h4 className="task-title">{task.title}</h4>
            <span 
              className={`domain-badge ${getDomainClass(task.domain)}`}
              style={{
                // Fallback inline styles if getDomainColorLight returns hex colors
                backgroundColor: task.domain === 'work' ? '#fef3c7' : 
                               task.domain === 'personal' ? '#dcfce7' : 
                               task.domain === 'health' ? '#fee2e2' : 
                               task.domain === 'learning' ? '#dbeafe' : '#f3f4f6',
                borderColor: task.domain === 'work' ? '#fde68a' : 
                           task.domain === 'personal' ? '#bbf7d0' : 
                           task.domain === 'health' ? '#fecaca' : 
                           task.domain === 'learning' ? '#bfdbfe' : '#e5e7eb',
                color: task.domain === 'work' ? '#92400e' : 
                      task.domain === 'personal' ? '#166534' : 
                      task.domain === 'health' ? '#991b1b' : 
                      task.domain === 'learning' ? '#1e40af' : '#374151'
              }}
            >
              {task.domain}
            </span>
          </div>
          
          <p className="reason-text">{recommendation.reason}</p>
          
          <div className="metadata-container">
            <div className="metadata-item">
              <Clock className="metadata-icon" />
              <span>{task.duration} minutes</span>
            </div>
            
            {goal && (
              <div className="metadata-item">
                <Target className="metadata-icon" />
                <span>Supports: {goal.title}</span>
              </div>
            )}
            
            <div className="metadata-item">
              Match: {Math.round(recommendation.score * 100)}%
            </div>
          </div>
          
          <div className="action-buttons">
            <button
              onClick={() => onAccept(recommendation.id)}
              className="accept-button"
            >
              <Check className="button-icon" />
              Accept
            </button>
            <button
              onClick={() => onDismiss(recommendation.id)}
              className="dismiss-button"
            >
              <X className="button-icon" />
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}