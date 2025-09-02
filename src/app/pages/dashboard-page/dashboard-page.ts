import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Atoms
import { ButtonComponent } from '../../atoms/button/button.component';
import { BadgeComponent } from '../../atoms/badge/badge.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { AvatarComponent } from '../../atoms/avatar/avatar';

// Molecules
import { CardTitleComponent } from '../../molecules/card-title/card-title';
import { SearchBoxComponent } from '../../molecules/search-box/search-box';

// Templates
import { DashboardLayoutComponent } from '../../templates/dashboard-layout/dashboard-layout';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    // Atoms
    ButtonComponent,
    BadgeComponent,
    IconComponent,
    AvatarComponent,
    // Molecules
    CardTitleComponent,
    SearchBoxComponent,
    // Templates
    DashboardLayoutComponent
  ],
  template: `
    <app-dashboard-layout
      title="Dashboard"
      pageTitle="Overview"
      [sidebarItems]="sidebarItems"
      [sidebarCollapsed]="sidebarCollapsed"
      userName="John Doe"
      userRole="Administrator"
      (navClick)="onNavClick($event)"
      (logout)="onLogout()"
      (sidebarToggle)="onSidebarToggle($event)"
    >
      <div header-actions>
        <app-button label="New Project" variant="primary" (pressed)="onNewProject()"></app-button>
        <app-button label="Export Report" variant="secondary" (pressed)="onExportReport()"></app-button>
      </div>
      
      <div class="dashboard-content">
        <!-- Welcome Section -->
        <div class="welcome-section">
          <div class="welcome-content">
            <h1 class="welcome-title">Welcome back, John! 👋</h1>
            <p class="welcome-subtitle">Here's what's happening with your projects today.</p>
          </div>
          <div class="welcome-actions">
            <app-search-box placeholder="Search dashboard..." (search)="onSearch($event)"></app-search-box>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon success">
              <app-icon name="trending-up" size="lg"></app-icon>
            </div>
            <div class="stat-content">
              <h3 class="stat-value">$24,780</h3>
              <p class="stat-label">Total Revenue</p>
              <div class="stat-change positive">
                <app-icon name="arrow-up" size="sm"></app-icon>
                <span>+12.5%</span>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon primary">
              <app-icon name="users" size="lg"></app-icon>
            </div>
            <div class="stat-content">
              <h3 class="stat-value">1,847</h3>
              <p class="stat-label">Active Users</p>
              <div class="stat-change positive">
                <app-icon name="arrow-up" size="sm"></app-icon>
                <span>+8.2%</span>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon warning">
              <app-icon name="shopping-cart" size="lg"></app-icon>
            </div>
            <div class="stat-content">
              <h3 class="stat-value">892</h3>
              <p class="stat-label">Orders</p>
              <div class="stat-change negative">
                <app-icon name="arrow-down" size="sm"></app-icon>
                <span>-2.1%</span>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon danger">
              <app-icon name="activity" size="lg"></app-icon>
            </div>
            <div class="stat-content">
              <h3 class="stat-value">98.2%</h3>
              <p class="stat-label">Uptime</p>
              <div class="stat-change positive">
                <app-icon name="arrow-up" size="sm"></app-icon>
                <span>+0.3%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content Grid -->
        <div class="content-grid">
          <!-- Recent Activity -->
          <div class="content-card">
            <app-card-title title="Recent Activity" subtitle="Latest updates from your team"></app-card-title>
            <div class="activity-list">
              <div class="activity-item" *ngFor="let activity of recentActivities">
                <div class="activity-avatar">
                  <app-avatar [name]="activity.user" [imageUrl]="activity.avatar" size="sm"></app-avatar>
                </div>
                <div class="activity-content">
                  <p class="activity-text">
                    <strong>{{ activity.user }}</strong> {{ activity.action }}
                  </p>
                  <p class="activity-time">{{ activity.time }}</p>
                </div>
                <div class="activity-badge">
                  <app-badge [label]="activity.type" [variant]="activity.badgeVariant" size="sm"></app-badge>
                </div>
              </div>
            </div>
            <div class="card-footer">
              <app-button label="View All Activity" variant="ghost" size="sm" (pressed)="onViewAllActivity()"></app-button>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="content-card">
            <app-card-title title="Quick Actions" subtitle="Common tasks and shortcuts"></app-card-title>
            <div class="quick-actions-grid">
              <button class="quick-action-btn" (click)="onQuickAction('create-project')">
                <app-icon name="plus" size="md"></app-icon>
                <span>New Project</span>
              </button>
              <button class="quick-action-btn" (click)="onQuickAction('invite-user')">
                <app-icon name="user-plus" size="md"></app-icon>
                <span>Invite User</span>
              </button>
              <button class="quick-action-btn" (click)="onQuickAction('generate-report')">
                <app-icon name="file-text" size="md"></app-icon>
                <span>Generate Report</span>
              </button>
              <button class="quick-action-btn" (click)="onQuickAction('schedule-meeting')">
                <app-icon name="calendar" size="md"></app-icon>
                <span>Schedule Meeting</span>
              </button>
            </div>
          </div>

          <!-- Notifications -->
          <div class="content-card">
            <app-card-title title="Notifications" subtitle="Important updates and alerts"></app-card-title>
            <div class="notifications-list">
              <div class="notification-item" *ngFor="let notification of notifications">
                <div class="notification-icon" [class]="notification.type">
                  <app-icon [name]="notification.icon" size="sm"></app-icon>
                </div>
                <div class="notification-content">
                  <p class="notification-title">{{ notification.title }}</p>
                  <p class="notification-message">{{ notification.message }}</p>
                  <p class="notification-time">{{ notification.time }}</p>
                </div>
                <button class="notification-dismiss" (click)="onDismissNotification(notification.id)">
                  <app-icon name="x" size="sm"></app-icon>
                </button>
              </div>
            </div>
          </div>

          <!-- System Status -->
          <div class="content-card">
            <app-card-title title="System Status" subtitle="Current system health and performance"></app-card-title>
            <div class="system-status">
              <div class="status-item" *ngFor="let status of systemStatus">
                <div class="status-info">
                  <span class="status-name">{{ status.name }}</span>
                  <span class="status-value">{{ status.value }}</span>
                </div>
                <div class="status-indicator" [class]="status.status"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Section -->
        <div class="charts-section">
          <div class="content-card full-width">
            <app-card-title title="Performance Analytics" subtitle="Monthly trends and insights"></app-card-title>
            <div class="chart-placeholder">
              <div class="chart-mock">
                <div class="chart-bars">
                  <div class="chart-bar" style="height: 60%"></div>
                  <div class="chart-bar" style="height: 80%"></div>
                  <div class="chart-bar" style="height: 45%"></div>
                  <div class="chart-bar" style="height: 90%"></div>
                  <div class="chart-bar" style="height: 70%"></div>
                  <div class="chart-bar" style="height: 85%"></div>
                  <div class="chart-bar" style="height: 65%"></div>
                </div>
                <div class="chart-labels">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
              <p class="chart-note">Chart visualization would be implemented with a charting library like Chart.js or D3.js</p>
            </div>
          </div>
        </div>

        <!-- Recent Projects -->
        <div class="content-card full-width">
          <app-card-title title="Recent Projects" subtitle="Your latest project updates"></app-card-title>
          <div class="projects-table">
            <div class="table-header">
              <div class="table-cell">Project Name</div>
              <div class="table-cell">Status</div>
              <div class="table-cell">Progress</div>
              <div class="table-cell">Team</div>
              <div class="table-cell">Due Date</div>
              <div class="table-cell">Actions</div>
            </div>
            <div class="table-row" *ngFor="let project of recentProjects">
              <div class="table-cell">
                <div class="project-info">
                  <h4 class="project-name">{{ project.name }}</h4>
                  <p class="project-description">{{ project.description }}</p>
                </div>
              </div>
              <div class="table-cell">
                <app-badge [label]="project.status" [variant]="project.statusVariant" size="sm"></app-badge>
              </div>
              <div class="table-cell">
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="project.progress"></div>
                </div>
                <span class="progress-text">{{ project.progress }}%</span>
              </div>
              <div class="table-cell">
                <div class="team-avatars">
                  <app-avatar 
                    *ngFor="let member of project.team.slice(0, 3)" 
                    [name]="member.name" 
                    [imageUrl]="member.avatar" 
                    size="sm">
                  </app-avatar>
                  <span *ngIf="project.team.length > 3" class="more-members">+{{ project.team.length - 3 }}</span>
                </div>
              </div>
              <div class="table-cell">
                <span class="due-date" [class.overdue]="project.isOverdue">{{ project.dueDate }}</span>
              </div>
              <div class="table-cell">
                <div class="action-buttons">
                  <button class="action-btn" (click)="onViewProject(project.id)">
                    <app-icon name="eye" size="sm"></app-icon>
                  </button>
                  <button class="action-btn" (click)="onEditProject(project.id)">
                    <app-icon name="edit" size="sm"></app-icon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </app-dashboard-layout>
  `,
  styles: [`
    .dashboard-content {
      padding: 2rem;
      background: #f8fafc;
      min-height: 100vh;
    }

    /* Welcome Section */
    .welcome-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      border-radius: 1rem;
      margin-bottom: 2rem;
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
    }

    .welcome-title {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
    }

    .welcome-subtitle {
      font-size: 1.1rem;
      margin: 0;
      opacity: 0.9;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 1rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      border: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .stat-icon.primary { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
    .stat-icon.success { background: linear-gradient(135deg, #10b981, #059669); }
    .stat-icon.warning { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .stat-icon.danger { background: linear-gradient(135deg, #ef4444, #dc2626); }

    .stat-value {
      font-size: 1.875rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.25rem 0;
    }

    .stat-label {
      color: #6b7280;
      margin: 0 0 0.5rem 0;
      font-size: 0.875rem;
    }

    .stat-change {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .stat-change.positive { color: #10b981; }
    .stat-change.negative { color: #ef4444; }

    /* Content Grid */
    .content-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .content-card {
      background: white;
      border-radius: 1rem;
      padding: 1.5rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      border: 1px solid #e5e7eb;
    }

    .content-card.full-width {
      grid-column: 1 / -1;
    }

    /* Activity List */
    .activity-list {
      margin-top: 1rem;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 0;
      border-bottom: 1px solid #f3f4f6;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-content {
      flex: 1;
    }

    .activity-text {
      margin: 0 0 0.25rem 0;
      color: #374151;
    }

    .activity-time {
      margin: 0;
      font-size: 0.875rem;
      color: #6b7280;
    }

    /* Quick Actions */
    .quick-actions-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }

    .quick-action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1.5rem;
      border: 2px solid #e5e7eb;
      border-radius: 0.75rem;
      background: white;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .quick-action-btn:hover {
      border-color: #3b82f6;
      background: #f8fafc;
      transform: translateY(-2px);
    }

    .quick-action-btn span {
      font-weight: 500;
      color: #374151;
    }

    /* Notifications */
    .notifications-list {
      margin-top: 1rem;
    }

    .notification-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1rem 0;
      border-bottom: 1px solid #f3f4f6;
    }

    .notification-item:last-child {
      border-bottom: none;
    }

    .notification-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .notification-icon.info { background: #3b82f6; }
    .notification-icon.success { background: #10b981; }
    .notification-icon.warning { background: #f59e0b; }
    .notification-icon.error { background: #ef4444; }

    .notification-content {
      flex: 1;
    }

    .notification-title {
      font-weight: 600;
      margin: 0 0 0.25rem 0;
      color: #111827;
    }

    .notification-message {
      margin: 0 0 0.25rem 0;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .notification-time {
      margin: 0;
      font-size: 0.75rem;
      color: #9ca3af;
    }

    .notification-dismiss {
      background: none;
      border: none;
      color: #9ca3af;
      cursor: pointer;
      padding: 0.25rem;
      border-radius: 0.25rem;
      transition: color 0.2s ease;
    }

    .notification-dismiss:hover {
      color: #6b7280;
    }

    /* System Status */
    .system-status {
      margin-top: 1rem;
    }

    .status-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 0;
      border-bottom: 1px solid #f3f4f6;
    }

    .status-item:last-child {
      border-bottom: none;
    }

    .status-name {
      font-weight: 500;
      color: #374151;
    }

    .status-value {
      color: #6b7280;
      font-size: 0.875rem;
    }

    .status-indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .status-indicator.online { background: #10b981; }
    .status-indicator.warning { background: #f59e0b; }
    .status-indicator.offline { background: #ef4444; }

    /* Charts Section */
    .charts-section {
      margin-bottom: 2rem;
    }

    .chart-placeholder {
      text-align: center;
      padding: 2rem;
    }

    .chart-mock {
      margin-bottom: 1rem;
    }

    .chart-bars {
      display: flex;
      align-items: end;
      justify-content: center;
      gap: 1rem;
      height: 200px;
      margin-bottom: 1rem;
    }

    .chart-bar {
      width: 40px;
      background: linear-gradient(to top, #3b82f6, #60a5fa);
      border-radius: 4px 4px 0 0;
      transition: height 0.3s ease;
    }

    .chart-labels {
      display: flex;
      justify-content: center;
      gap: 1rem;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .chart-note {
      color: #9ca3af;
      font-size: 0.875rem;
      font-style: italic;
    }

    /* Projects Table */
    .projects-table {
      margin-top: 1rem;
    }

    .table-header {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
      gap: 1rem;
      padding: 1rem;
      background: #f9fafb;
      border-radius: 0.5rem;
      font-weight: 600;
      color: #374151;
      margin-bottom: 1rem;
    }

    .table-row {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
      gap: 1rem;
      padding: 1rem;
      border-bottom: 1px solid #f3f4f6;
      align-items: center;
    }

    .table-row:last-child {
      border-bottom: none;
    }

    .table-cell {
      display: flex;
      align-items: center;
    }

    .project-name {
      margin: 0 0 0.25rem 0;
      font-weight: 600;
      color: #111827;
    }

    .project-description {
      margin: 0;
      font-size: 0.875rem;
      color: #6b7280;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #e5e7eb;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #3b82f6, #60a5fa);
      transition: width 0.3s ease;
    }

    .progress-text {
      font-size: 0.875rem;
      color: #6b7280;
    }

    .team-avatars {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .more-members {
      font-size: 0.75rem;
      color: #6b7280;
      background: #f3f4f6;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
    }

    .due-date {
      font-size: 0.875rem;
      color: #6b7280;
    }

    .due-date.overdue {
      color: #ef4444;
      font-weight: 500;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .action-btn {
      background: none;
      border: 1px solid #e5e7eb;
      border-radius: 0.375rem;
      padding: 0.5rem;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #6b7280;
    }

    .action-btn:hover {
      background: #f9fafb;
      border-color: #d1d5db;
      color: #374151;
    }

    .card-footer {
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #f3f4f6;
      text-align: center;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
      
      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      }
    }

    @media (max-width: 768px) {
      .dashboard-content {
        padding: 1rem;
      }
      
      .welcome-section {
        flex-direction: column;
        text-align: center;
        gap: 1rem;
      }
      
      .welcome-title {
        font-size: 1.5rem;
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .quick-actions-grid {
        grid-template-columns: 1fr;
      }
      
      .table-header,
      .table-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }
      
      .table-cell {
        justify-content: center;
        text-align: center;
      }
    }
  `]
})
export class DashboardPageComponent implements OnInit {
  sidebarCollapsed = false;

  // Sidebar items
  sidebarItems = [
    { label: 'Dashboard', icon: 'dashboard', url: '/dashboard', active: true },
    { label: 'Projects', icon: 'folder', url: '/projects' },
    { label: 'Users', icon: 'users', url: '/users' },
    { label: 'Analytics', icon: 'bar-chart', url: '/analytics' },
    { label: 'Settings', icon: 'settings', url: '/settings' }
  ];

  // Recent activities
  recentActivities: Array<{
    user: string;
    action: string;
    time: string;
    type: string;
    badgeVariant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
    avatar: string;
  }> = [
    {
      user: 'Sarah Wilson',
      action: 'completed the project setup',
      time: '2 minutes ago',
      type: 'Project',
      badgeVariant: 'success',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
    },
    {
      user: 'Mike Johnson',
      action: 'added new team member',
      time: '15 minutes ago',
      type: 'Team',
      badgeVariant: 'primary',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    },
    {
      user: 'Emily Davis',
      action: 'updated project timeline',
      time: '1 hour ago',
      type: 'Project',
      badgeVariant: 'warning',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    },
    {
      user: 'Alex Brown',
      action: 'deployed to production',
      time: '2 hours ago',
      type: 'Deployment',
      badgeVariant: 'success',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
    }
  ];

  // Notifications
  notifications = [
    {
      id: 1,
      type: 'info',
      icon: 'info',
      title: 'System Update Available',
      message: 'A new system update is ready to install',
      time: '5 minutes ago'
    },
    {
      id: 2,
      type: 'success',
      icon: 'check-circle',
      title: 'Backup Completed',
      message: 'Daily backup has been completed successfully',
      time: '1 hour ago'
    },
    {
      id: 3,
      type: 'warning',
      icon: 'alert-triangle',
      title: 'High Memory Usage',
      message: 'Server memory usage is above 80%',
      time: '2 hours ago'
    }
  ];

  // System status
  systemStatus = [
    { name: 'Web Server', value: 'Online', status: 'online' },
    { name: 'Database', value: 'Online', status: 'online' },
    { name: 'Cache Server', value: 'Online', status: 'online' },
    { name: 'File Storage', value: 'Warning', status: 'warning' },
    { name: 'Email Service', value: 'Online', status: 'online' }
  ];

  // Recent projects
  recentProjects: Array<{
    id: number;
    name: string;
    description: string;
    status: string;
    statusVariant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
    progress: number;
    team: Array<{ name: string; avatar: string }>;
    dueDate: string;
    isOverdue: boolean;
  }> = [
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Modern online shopping platform with React',
      status: 'In Progress',
      statusVariant: 'primary',
      progress: 75,
      team: [
        { name: 'Sarah Wilson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100' },
        { name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
        { name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100' }
      ],
      dueDate: 'Dec 15, 2024',
      isOverdue: false
    },
    {
      id: 2,
      name: 'Mobile App Redesign',
      description: 'UI/UX redesign for iOS and Android apps',
      status: 'Review',
      statusVariant: 'warning',
      progress: 90,
      team: [
        { name: 'Alex Brown', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
        { name: 'Lisa Chen', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100' }
      ],
      dueDate: 'Dec 10, 2024',
      isOverdue: true
    },
    {
      id: 3,
      name: 'API Documentation',
      description: 'Comprehensive API documentation and examples',
      status: 'Completed',
      statusVariant: 'success',
      progress: 100,
      team: [
        { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' }
      ],
      dueDate: 'Dec 5, 2024',
      isOverdue: false
    }
  ];

  ngOnInit(): void {
    // Initialize dashboard data
  }

  // Event handlers
  onNavClick(item: any): void {
    console.log('Navigation clicked:', item);
  }

  onLogout(): void {
    console.log('Logout clicked');
  }

  onSidebarToggle(collapsed: boolean): void {
    this.sidebarCollapsed = collapsed;
    console.log('Sidebar toggled:', collapsed);
  }

  onNewProject(): void {
    console.log('New project clicked');
  }

  onExportReport(): void {
    console.log('Export report clicked');
  }

  onSearch(query: string): void {
    console.log('Search query:', query);
  }

  onViewAllActivity(): void {
    console.log('View all activity clicked');
  }

  onQuickAction(action: string): void {
    console.log('Quick action clicked:', action);
  }

  onDismissNotification(id: number): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    console.log('Notification dismissed:', id);
  }

  onViewProject(id: number): void {
    console.log('View project clicked:', id);
  }

  onEditProject(id: number): void {
    console.log('Edit project clicked:', id);
  }
}
