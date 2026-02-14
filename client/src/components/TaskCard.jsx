import Checkbox from './ui/checkbox';
import { Badge } from './ui/badge';
import { Clock, Zap } from 'lucide-react';
import { getDomainColor } from '../utils/mockData';
import './styles.css';

export function TaskCard({ task, onToggle }) {
  const getEnergyIcon = () => {
    switch (task.energyLevel) {
      case 'high':
        return <Zap className="energy-icon high-energy" />;
      case 'medium':
        return <Zap className="energy-icon medium-energy" />;
      case 'low':
        return <Zap className="energy-icon low-energy" />;
      default:
        return null;
    }
  };

  const getPriorityClass = () => {
    switch (task.priority) {
      case 'high':
        return 'high-priority';
      case 'medium':
        return 'medium-priority';
      case 'low':
        return 'low-priority';
      default:
        return '';
    }
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <div className="task-details">
          <div className="task-header">
            <h4 className={`task-title ${task.completed ? 'completed' : ''}`}>
              {task.title}
            </h4>
            <div className={`domain-indicator ${getDomainColor(task.domain)}`} />
          </div>
          
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          
          <div className="task-metadata">
            <div className="metadata-item duration">
              <Clock className="metadata-icon" />
              <span>{task.duration} min</span>
            </div>
            
            <div className="metadata-item energy-level">
              {getEnergyIcon()}
              <span className="energy-text">{task.energyLevel}</span>
            </div>
            
            <Badge variant="outline" className={`priority-badge ${getPriorityClass()}`}>
              {task.priority}
            </Badge>
            
            {task.tags?.map((tag) => (
              <Badge key={tag} variant="secondary" className="tag-badge">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}