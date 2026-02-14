import { mockAnalytics, getDomainColor } from '../../utils/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { TrendingUp, Clock, Target, Flame } from 'lucide-react';
import './AnalyticsScreen.css';

export default function AnalyticsScreen() {
  const timeByDomainData = Object.entries(mockAnalytics.timeByDomain).map(([domain, time]) => ({
    domain,
    minutes: time,
    hours: Math.round((time / 60) * 10) / 10,
  }));

  const COLORS = {
    Startup: '#a855f7',
    Work: '#3b82f6',
    Education: '#22c55e',
    Financial: '#f97316',
  };

  const weeklyProgressData = mockAnalytics.weeklyProgress.map(day => ({
    ...day,
    completionRate: Math.round((day.completed / day.total) * 100),
  }));

  return (
    <div className="analytics-screen">
      {/* Header */}
      <div className="analytics-header">
        <h1>Analytics & Insights</h1>
        <p>Track your productivity and identify optimization opportunities</p>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <Card>
          <CardHeader className="metrics-card-header">
            <div className="metric-header">
              <Target className="metric-icon" />
              <CardDescription>Completion Rate</CardDescription>
            </div>
            <CardTitle className="metric-value">{mockAnalytics.completionRate}%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="metric-trend positive">+5% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="metrics-card-header">
            <div className="metric-header">
              <Flame className="metric-icon" />
              <CardDescription>Current Streak</CardDescription>
            </div>
            <CardTitle className="metric-value">{mockAnalytics.streakDays} days</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="metric-trend neutral">Keep it up!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="metrics-card-header">
            <div className="metric-header">
              <Clock className="metric-icon" />
              <CardDescription>Total Time This Week</CardDescription>
            </div>
            <CardTitle className="metric-value">14h</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="metric-subtext">Across all domains</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="metrics-card-header">
            <div className="metric-header">
              <TrendingUp className="metric-icon" />
              <CardDescription>Weekly Average</CardDescription>
            </div>
            <CardTitle className="metric-value">7.5</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="metric-subtext">Tasks per day</p>
          </CardContent>
        </Card>
      </div>

      {/* Time by Domain */}
      <div className="charts-grid">
        <Card>
          <CardHeader>
            <CardTitle>Time Distribution by Domain</CardTitle>
            <CardDescription>Weekly time investment across life domains</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeByDomainData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="domain" />
                <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => [`${value} hours`, 'Time Spent']}
                />
                <Bar dataKey="hours" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Domain Breakdown</CardTitle>
            <CardDescription>Proportional time allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={timeByDomainData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ domain, hours }) => `${domain}: ${hours}h`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="hours"
                >
                  {timeByDomainData.map((entry) => (
                    <Cell key={entry.domain} fill={COLORS[entry.domain]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} hours`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Progress Trend */}
      <Card className="weekly-trend-card">
        <CardHeader>
          <CardTitle>Weekly Completion Trend</CardTitle>
          <CardDescription>Task completion rate over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyProgressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="completed" 
                stroke="#22c55e" 
                strokeWidth={2} 
                name="Completed"
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#94a3b8" 
                strokeWidth={2} 
                name="Total"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Domain Insights */}
      <div className="insights-grid">
        <Card>
          <CardHeader>
            <CardTitle>Under-invested Areas</CardTitle>
            <CardDescription>Domains that need more attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="insights-list">
              <div className="insight-item warning">
                <div className="insight-item-content">
                  <div className={`domain-indicator ${getDomainColor('Financial')}`} />
                  <div>
                    <div className="insight-item-title">Financial</div>
                    <div className="insight-item-subtext">1.5h this week</div>
                  </div>
                </div>
                <div className="insight-item-value negative">-30% vs goal</div>
              </div>

              <div className="insight-item caution">
                <div className="insight-item-content">
                  <div className={`domain-indicator ${getDomainColor('Education')}`} />
                  <div>
                    <div className="insight-item-title">Education</div>
                    <div className="insight-item-subtext">2.5h this week</div>
                  </div>
                </div>
                <div className="insight-item-value neutral">-15% vs goal</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Peak Performance Times</CardTitle>
            <CardDescription>When you're most productive</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="insights-list">
              <div className="insight-item success">
                <div>
                  <div className="insight-item-title">Morning (7AM - 9AM)</div>
                  <div className="insight-item-subtext">85% completion rate</div>
                </div>
                <div className="insight-icon success">
                  <TrendingUp />
                </div>
              </div>

              <div className="insight-item info">
                <div>
                  <div className="insight-item-title">Evening (6PM - 10PM)</div>
                  <div className="insight-item-subtext">72% completion rate</div>
                </div>
                <div className="insight-icon info">
                  <TrendingUp />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}