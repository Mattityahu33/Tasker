import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Switch } from '../../components/ui/switch';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Separator } from '../../components/ui/separator';
import { Settings as SettingsIcon, User, Bell, Palette, Tag, Brain } from 'lucide-react';
import './SettingsScreen.css';

export default function SettingsScreen() {
  return (
    <div className="settings-container">
      {/* Header */}
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">
          Customize your experience and manage preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <User className="settings-card-icon" />
            <CardTitle>Profile</CardTitle>
          </div>
          <CardDescription>Manage your account information</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-grid">
            <div className="settings-input-group">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" defaultValue="John Doe" />
            </div>
            <div className="settings-input-group">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" defaultValue="john@example.com" />
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Life Domains */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <Tag className="settings-card-icon" />
            <CardTitle>Life Domains</CardTitle>
          </div>
          <CardDescription>Customize the life domains you want to track</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-grid">
            <div className="settings-domain-item settings-domain-purple">
              <div className="settings-domain-info">
                <div className="settings-domain-indicator settings-domain-indicator-purple" />
                <span className="settings-domain-name">Startup</span>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="settings-domain-item settings-domain-blue">
              <div className="settings-domain-info">
                <div className="settings-domain-indicator settings-domain-indicator-blue" />
                <span className="settings-domain-name">Work</span>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="settings-domain-item settings-domain-green">
              <div className="settings-domain-info">
                <div className="settings-domain-indicator settings-domain-indicator-green" />
                <span className="settings-domain-name">Education</span>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="settings-domain-item settings-domain-orange">
              <div className="settings-domain-info">
                <div className="settings-domain-indicator settings-domain-indicator-orange" />
                <span className="settings-domain-name">Financial</span>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
          
          <Button variant="outline">Add Custom Domain</Button>
        </CardContent>
      </Card>

      {/* Recommendation Settings */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <Brain className="settings-card-icon" />
            <CardTitle>Smart Recommendations</CardTitle>
          </div>
          <CardDescription>Configure how recommendations are generated</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Consider Energy Levels</Label>
              <p className="settings-switch-description">Match tasks to your energy throughout the day</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="settings-separator" />

          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Prioritize Long-term Goals</Label>
              <p className="settings-switch-description">Favor tasks that contribute to goal progress</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="settings-separator" />

          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Balance Across Domains</Label>
              <p className="settings-switch-description">Ensure equal attention to all life domains</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="settings-separator" />

          <div className="settings-select-group">
            <Label>Recommendation Frequency</Label>
            <Select defaultValue="realtime">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="realtime">Real-time</SelectItem>
                <SelectItem value="hourly">Hourly</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Work Schedule */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <SettingsIcon className="settings-card-icon" />
            <CardTitle>Default Schedule</CardTitle>
          </div>
          <CardDescription>Set your typical work and sleep hours</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-grid">
            <div className="settings-input-group">
              <Label>Work Start Time</Label>
              <Input type="time" defaultValue="09:00" />
            </div>
            <div className="settings-input-group">
              <Label>Work End Time</Label>
              <Input type="time" defaultValue="18:00" />
            </div>
            <div className="settings-input-group">
              <Label>Sleep Start Time</Label>
              <Input type="time" defaultValue="22:00" />
            </div>
            <div className="settings-input-group">
              <Label>Wake Up Time</Label>
              <Input type="time" defaultValue="07:00" />
            </div>
          </div>
          <Button>Update Schedule</Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <Bell className="settings-card-icon" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>Manage notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Task Reminders</Label>
              <p className="settings-switch-description">Get notified about upcoming tasks</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="settings-separator" />

          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Goal Milestones</Label>
              <p className="settings-switch-description">Celebrate when you complete milestones</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator className="settings-separator" />

          <div className="settings-switch-item">
            <div className="settings-switch-label">
              <Label>Daily Recommendations</Label>
              <p className="settings-switch-description">Receive daily task suggestions</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <div className="settings-card-header">
            <Palette className="settings-card-icon" />
            <CardTitle>Appearance</CardTitle>
          </div>
          <CardDescription>Customize the look and feel</CardDescription>
        </CardHeader>
        <CardContent className="settings-card-content">
          <div className="settings-select-group">
            <Label>Theme</Label>
            <Select defaultValue="light">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}