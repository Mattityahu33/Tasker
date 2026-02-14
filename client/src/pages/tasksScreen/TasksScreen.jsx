import { useState } from 'react';
import { TaskCard } from '../../components/TaskCard';
import { mockTasks } from '../../utils/mockData';
import { Button } from '../../components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import './TasksScreen.css';

export default function TasksScreen() {
  const [tasks, setTasks] = useState(mockTasks);
  const [filterDomain, setFilterDomain] = useState('all');
  const [filterDuration, setFilterDuration] = useState('all');

  const handleToggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filterDomain !== 'all' && task.domain !== filterDomain) return false;
    if (filterDuration === 'short' && task.duration > 30) return false;
    if (filterDuration === 'medium' && (task.duration < 30 || task.duration > 60)) return false;
    if (filterDuration === 'long' && task.duration < 60) return false;
    return true;
  });

  const groupedTasks = filteredTasks.reduce((acc, task) => {
    if (!acc[task.domain]) acc[task.domain] = [];
    acc[task.domain].push(task);
    return acc;
  }, {});

  const getStats = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const pending = total - completed;
    return { completed, total, pending };
  };

  const stats = getStats();

  return (
    <div className="tasks-screen">
      {/* Header */}
      <div className="header">
        <div>
          <h1>Task & Skill Planner</h1>
          <p>Organize and track tasks across all life domains</p>
        </div>
        <Button>
          <Plus className="button-icon" />
          New Task
        </Button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <Card>
          <CardHeader className="stats-card-header">
            <CardDescription>Pending Tasks</CardDescription>
            <CardTitle className="stats-number">{stats.pending}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="stats-card-header">
            <CardDescription>Completed</CardDescription>
            <CardTitle className="stats-number">{stats.completed}</CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="stats-card-header">
            <CardDescription>Completion Rate</CardDescription>
            <CardTitle className="stats-number">
              {Math.round((stats.completed / stats.total) * 100)}%
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Filters */}
      <Card className="filters-card">
        <CardHeader>
          <div className="filters-header">
            <Filter className="filter-icon" />
            <CardTitle>Filters</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="filters-container">
            <div className="filter-group">
              <label className="filter-label">Domain</label>
              <Select value={filterDomain} onValueChange={(value) => setFilterDomain(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Domains</SelectItem>
                  <SelectItem value="Startup">Startup</SelectItem>
                  <SelectItem value="Work">Work</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Duration</label>
              <Select value={filterDuration} onValueChange={setFilterDuration}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="short">Short (≤30 min)</SelectItem>
                  <SelectItem value="medium">Medium (30-60 min)</SelectItem>
                  <SelectItem value="long">Long (≥60 min)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks by Domain */}
      <Tabs defaultValue="all" className="tasks-tabs">
        <TabsList>
          <TabsTrigger value="all">All Tasks</TabsTrigger>
          <TabsTrigger value="grouped">By Domain</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="tasks-list">
          {filteredTasks.length === 0 ? (
            <Card>
              <CardContent className="no-tasks-message">
                No tasks match your filters
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} onToggle={handleToggleTask} />
            ))
          )}
        </TabsContent>

        <TabsContent value="grouped" className="grouped-tasks">
          {Object.entries(groupedTasks).map(([domain, domainTasks]) => (
            <Card key={domain} className="domain-card">
              <CardHeader>
                <CardTitle className="domain-title">
                  {domain}
                  <span className="task-count">
                    ({domainTasks.length} tasks)
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="domain-tasks">
                {domainTasks.map(task => (
                  <TaskCard key={task.id} task={task} onToggle={handleToggleTask} />
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}