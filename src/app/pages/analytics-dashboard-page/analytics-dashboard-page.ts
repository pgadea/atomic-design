import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    fill?: boolean;
  }[];
}

interface KPICard {
  title: string;
  value: string;
  change: {
    value: number;
    isPositive: boolean;
    period: string;
  };
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  trend: 'up' | 'down' | 'stable';
}

interface AnalyticsFilter {
  dateRange: 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom';
  startDate?: string;
  endDate?: string;
  metrics: string[];
  groupBy: 'day' | 'week' | 'month' | 'quarter';
}

@Component({
  selector: 'app-analytics-dashboard-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './analytics-dashboard-page.html',
  styleUrls: ['./analytics-dashboard-page.css']
})
export class AnalyticsDashboardPageComponent implements OnInit, OnDestroy {
  // Page state
  isLoading = false; // Start with loading false to test
  activeTab = 'overview';
  selectedDateRange = 'month';
  showDatePicker = false;
  private realTimeInterval: any = null;
  
  // Filters
  filters: AnalyticsFilter = {
    dateRange: 'month',
    metrics: ['revenue', 'users', 'orders'],
    groupBy: 'day'
  };

  // KPI Cards
  kpiCards: KPICard[] = [
    {
      title: 'Total Revenue',
      value: '$124,580',
      change: { value: 12.5, isPositive: true, period: 'vs last month' },
      icon: 'dollar-sign',
      color: 'success',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: '2,847',
      change: { value: 8.2, isPositive: true, period: 'vs last month' },
      icon: 'users',
      color: 'primary',
      trend: 'up'
    },
    {
      title: 'Total Orders',
      value: '1,234',
      change: { value: 15.3, isPositive: true, period: 'vs last month' },
      icon: 'shopping-cart',
      color: 'info',
      trend: 'up'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: { value: 2.1, isPositive: false, period: 'vs last month' },
      icon: 'trending-up',
      color: 'warning',
      trend: 'down'
    }
  ];

  // Chart Data
  revenueChartData: ChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [45000, 52000, 48000, 61000, 55000, 68000],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true
      }
    ]
  };

  userGrowthChartData: ChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Users',
        data: [120, 180, 150, 220, 190, 250],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true
      },
      {
        label: 'Active Users',
        data: [800, 950, 1100, 1250, 1400, 1600],
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true
      }
    ]
  };

  // Top Products Data
  topProducts = [
    { name: 'Wireless Headphones', sales: 234, revenue: 46800, growth: 12.5 },
    { name: 'Smart Watch', sales: 189, revenue: 56700, growth: 8.2 },
    { name: 'Laptop', sales: 156, revenue: 202800, growth: 15.3 },
    { name: 'Camera', sales: 98, revenue: 88200, growth: 5.7 },
    { name: 'Gaming Console', sales: 87, revenue: 43500, growth: 22.1 }
  ];

  // Recent Activity
  recentActivity = [
    { type: 'order', message: 'New order #1234 received', time: '2 minutes ago', user: 'John Doe' },
    { type: 'user', message: 'New user registered', time: '5 minutes ago', user: 'Jane Smith' },
    { type: 'payment', message: 'Payment processed', time: '8 minutes ago', user: 'Bob Johnson' },
    { type: 'refund', message: 'Refund requested', time: '12 minutes ago', user: 'Alice Brown' },
    { type: 'review', message: 'New product review', time: '15 minutes ago', user: 'Charlie Wilson' }
  ];

  // Geographic Data
  geographicData = [
    { country: 'United States', users: 1247, revenue: 45600, percentage: 45 },
    { country: 'Canada', users: 456, revenue: 18900, percentage: 18 },
    { country: 'United Kingdom', users: 389, revenue: 15600, percentage: 15 },
    { country: 'Germany', users: 234, revenue: 9800, percentage: 12 },
    { country: 'France', users: 178, revenue: 7200, percentage: 10 }
  ];

  // Device Analytics
  deviceData = [
    { device: 'Desktop', users: 1247, percentage: 45 },
    { device: 'Mobile', users: 1389, percentage: 50 },
    { device: 'Tablet', users: 178, percentage: 5 }
  ];

  // Traffic Sources
  trafficSources = [
    { source: 'Organic Search', users: 1247, percentage: 45 },
    { source: 'Direct', users: 689, percentage: 25 },
    { source: 'Social Media', users: 556, percentage: 20 },
    { source: 'Referral', users: 278, percentage: 10 }
  ];

  ngOnInit() {
    console.log('Analytics Dashboard initializing...');
    console.log('Initial loading state:', this.isLoading);
    this.loadAnalyticsData();
    this.startRealTimeUpdates();
    console.log('Analytics Dashboard initialized');
    console.log('Final loading state:', this.isLoading);
  }

  ngOnDestroy() {
    this.stopRealTimeUpdates();
  }

  loadAnalyticsData() {
    this.isLoading = true;
    console.log('Loading analytics data...');
    
    // Simulate API call with proper error handling
    setTimeout(() => {
      this.isLoading = false;
      console.log('Analytics data loaded successfully');
    }, 1000);
    
    // Fallback: ensure loading is set to false after 2 seconds
    setTimeout(() => {
      if (this.isLoading) {
        console.log('Fallback: forcing loading to false');
        this.isLoading = false;
      }
    }, 2000);
  }

  startRealTimeUpdates() {
    // Simulate real-time data updates
    this.realTimeInterval = setInterval(() => {
      this.updateRealTimeData();
    }, 30000); // Update every 30 seconds
  }

  stopRealTimeUpdates() {
    // Clean up intervals
    if (this.realTimeInterval) {
      clearInterval(this.realTimeInterval);
      this.realTimeInterval = null;
    }
  }

  updateRealTimeData() {
    // Update some metrics in real-time
    this.kpiCards[1].value = (Math.floor(Math.random() * 100) + 2800).toString();
  }

  // Filter methods
  onDateRangeChange(range: string) {
    this.selectedDateRange = range;
    this.loadAnalyticsData();
  }

  onMetricToggle(metric: string) {
    const index = this.filters.metrics.indexOf(metric);
    if (index > -1) {
      this.filters.metrics.splice(index, 1);
    } else {
      this.filters.metrics.push(metric);
    }
    this.loadAnalyticsData();
  }

  onGroupByChange(groupBy: string) {
    this.filters.groupBy = groupBy as any;
    this.loadAnalyticsData();
  }

  // Tab navigation
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  // Export functionality
  exportData(format: 'csv' | 'pdf' | 'excel') {
    console.log(`Exporting data in ${format} format`);
    // Implement export logic
  }

  // Debug method to test loading state
  toggleLoading() {
    this.isLoading = !this.isLoading;
    console.log('Loading state toggled to:', this.isLoading);
  }

  // Chart interaction handlers
  onChartClick(event: any) {
    console.log('Chart clicked:', event);
  }

  onChartHover(event: any) {
    console.log('Chart hover:', event);
  }

  // Utility methods
  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      order: '🛒',
      user: '👤',
      payment: '💳',
      refund: '↩️',
      review: '⭐'
    };
    return icons[type] || '📝';
  }

  getActivityColor(type: string): string {
    const colors: { [key: string]: string } = {
      order: 'text-green-600',
      user: 'text-blue-600',
      payment: 'text-purple-600',
      refund: 'text-red-600',
      review: 'text-yellow-600'
    };
    return colors[type] || 'text-gray-600';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  formatNumber(num: number): string {
    return new Intl.NumberFormat('en-US').format(num);
  }

  getGrowthColor(growth: number): string {
    return growth >= 0 ? 'text-green-600' : 'text-red-600';
  }

  getGrowthIcon(growth: number): string {
    return growth >= 0 ? '↗️' : '↘️';
  }

  // Chart utility methods
  getDeviceColor(device: string): string {
    const colors: { [key: string]: string } = {
      'Desktop': '#3b82f6',
      'Mobile': '#10b981',
      'Tablet': '#f59e0b'
    };
    return colors[device] || '#6b7280';
  }

  getDeviceRotation(percentage: number): number {
    // Calculate rotation for pie chart segments
    const total = this.deviceData.reduce((sum, d) => sum + d.percentage, 0);
    const cumulative = this.deviceData
      .filter(d => d.percentage < percentage)
      .reduce((sum, d) => sum + d.percentage, 0);
    return (cumulative / total) * 360;
  }

  getTrafficColor(source: string): string {
    const colors: { [key: string]: string } = {
      'Organic Search': '#10b981',
      'Direct': '#3b82f6',
      'Social Media': '#f59e0b',
      'Referral': '#8b5cf6'
    };
    return colors[source] || '#6b7280';
  }
}
