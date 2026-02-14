import { useState } from 'react';
import { TimelineBlock } from '../../components/TimelineBlock';
import { generateMockSchedule } from '../../utils/mockData';
import { Button } from '../../components/ui/button';
import { Plus, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import './ScheduleScreen.css';

export default function ScheduleScreen() {
  const [schedule] = useState(generateMockSchedule());
  const [currentDate] = useState(new Date());

  const freeBlocks = schedule.filter(block => block.type === 'free');
  const totalFreeMinutes = freeBlocks.reduce((acc, block) => {
    const diff = block.endTime.getTime() - block.startTime.getTime();
    return acc + diff / (1000 * 60);
  }, 0);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="schedule-screen">
      {/* Header */}
      <div className="schedule-header">
        <div className="schedule-header-text">
          <h1 className="schedule-title">Schedule Dashboard</h1>
          <p className="schedule-subtitle">
            Visualize your day and optimize your free time
          </p>
        </div>
        <Button>
          <Plus className="schedule-icon schedule-icon-left" />
          Add Shift
        </Button>
      </div>

      {/* Date Navigation */}
      <Card>
        <CardContent className="schedule-date-card-content">
          <div className="schedule-date-nav">
            <Button variant="outline" size="sm">
              <ChevronLeft className="schedule-icon schedule-icon-left-sm" />
              Previous
            </Button>
            
            <div className="schedule-date-center">
              <Calendar className="schedule-date-icon" />
              <span className="schedule-date-text">{formatDate(currentDate)}</span>
            </div>
            
            <Button variant="outline" size="sm">
              Next
              <ChevronRight className="schedule-icon schedule-icon-right-sm" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="schedule-stats-grid">
        <Card>
          <CardHeader className="schedule-card-header">
            <CardDescription>Total Free Time</CardDescription>
            <CardTitle className="schedule-card-title">{Math.round(totalFreeMinutes / 60)}h {totalFreeMinutes % 60}m</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="schedule-card-header">
            <CardDescription>Free Blocks</CardDescription>
            <CardTitle className="schedule-card-title">{freeBlocks.length}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="schedule-card-header">
            <CardDescription>Largest Block</CardDescription>
            <CardTitle className="schedule-card-title">4h 0m</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Timeline</CardTitle>
          <CardDescription>
            Click on free time blocks to schedule tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="schedule-timeline-list">
            {schedule.map((block) => (
              <TimelineBlock
                key={block.id}
                block={block}
                onClick={() => {
                  if (block.type === 'free' && block.status === 'available') {
                    console.log('Schedule task in this block:', block);
                  }
                }}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="schedule-legend">
            <div className="schedule-legend-item">
              <div className="legend-swatch legend-swatch-work" />
              <span className="schedule-legend-text">Work Shift</span>
            </div>
            <div className="schedule-legend-item">
              <div className="legend-swatch legend-swatch-free" />
              <span className="schedule-legend-text">Free Time (Available)</span>
            </div>
            <div className="schedule-legend-item">
              <div className="legend-swatch legend-swatch-sleep" />
              <span className="schedule-legend-text">Sleep</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
