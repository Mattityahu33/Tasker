import { Clock } from 'lucide-react';
import './styles.css'


export function TimelineBlock({ block, onClick }) {
  const getBlockClass = () => {
    switch (block.type) {
      case 'shift':
        return 'timeline-block-shift';
      case 'free':
        return block.status === 'available' 
          ? 'timeline-block-free-available' 
          : 'timeline-block-free-unavailable';
      case 'sleep':
        return 'timeline-block-sleep';
      default:
        return 'timeline-block-default';
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  const getDuration = () => {
    const diff = block.endTime.getTime() - block.startTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const getHeight = () => {
    const diff = block.endTime.getTime() - block.startTime.getTime();
    const hours = diff / (1000 * 60 * 60);
    // Each hour = 80px
    return `${hours * 80}px`;
  };

  const handleClick = () => {
    if (block.type === 'free' && block.status === 'available' && onClick) {
      onClick(block);
    }
  };

  return (
    <div
      className={`timeline-block ${getBlockClass()}`}
      style={{ minHeight: getHeight() }}
      onClick={handleClick}
    >
      <div className="timeline-block-content">
        <div className="block-header">
          <div className="block-title-row">
            <Clock className="block-icon" />
            <span className="block-title">{block.title}</span>
          </div>
          {block.type === 'free' && block.status === 'available' && (
            <span className="available-badge">Available</span>
          )}
        </div>
        <div className="block-time">
          {formatTime(block.startTime)} - {formatTime(block.endTime)}
        </div>
        <div className="block-duration">{getDuration()}</div>
      </div>
    </div>
  );
}