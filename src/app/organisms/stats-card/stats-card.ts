import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../atoms/icon/icon.component';

export interface StatsCardData {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
    period: string;
  };
  icon?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  trend?: 'up' | 'down' | 'stable';
}

@Component({
  selector: 'app-stats-card',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="stats-card" [class]="'variant-' + (data.color || 'primary')">
      <div class="stats-header">
        <div class="stats-icon" *ngIf="data.icon">
          <app-icon [name]="data.icon" size="lg"></app-icon>
        </div>
        <div class="stats-content">
          <h3 class="stats-title">{{ data.title }}</h3>
          <div class="stats-value">{{ data.value }}</div>
          <div class="stats-change" *ngIf="data.change">
            <span class="change-indicator" [class]="data.change.isPositive ? 'positive' : 'negative'">
              <app-icon 
                [name]="data.change.isPositive ? 'trending-up' : 'trending-down'" 
                size="sm">
              </app-icon>
              {{ data.change.isPositive ? '+' : '' }}{{ data.change.value }}%
            </span>
            <span class="change-period">{{ data.change.period }}</span>
          </div>
        </div>
      </div>
      <div class="stats-trend" *ngIf="data.trend">
        <div class="trend-line" [class]="'trend-' + data.trend"></div>
      </div>
    </div>
  `,
  styles: [`
    .stats-card {
      background: white;
      border-radius: 1rem;
      padding: 1.5rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      border: 1px solid #e5e7eb;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      position: relative;
      overflow: hidden;
    }

    .stats-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }

    .stats-header {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .stats-icon {
      width: 60px;
      height: 60px;
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .stats-content {
      flex: 1;
    }

    .stats-title {
      margin: 0 0 0.5rem 0;
      font-size: 0.875rem;
      font-weight: 500;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .stats-value {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      margin: 0 0 0.5rem 0;
      line-height: 1;
    }

    .stats-change {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .change-indicator {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .change-indicator.positive {
      color: #10b981;
    }

    .change-indicator.negative {
      color: #ef4444;
    }

    .change-period {
      font-size: 0.75rem;
      color: #9ca3af;
    }

    .stats-trend {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
    }

    .trend-line {
      height: 100%;
      background: linear-gradient(90deg, transparent, currentColor);
      opacity: 0.3;
    }

    /* Variant Colors */
    .variant-primary .stats-icon {
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    }

    .variant-success .stats-icon {
      background: linear-gradient(135deg, #10b981, #059669);
    }

    .variant-warning .stats-icon {
      background: linear-gradient(135deg, #f59e0b, #d97706);
    }

    .variant-danger .stats-icon {
      background: linear-gradient(135deg, #ef4444, #dc2626);
    }

    .variant-info .stats-icon {
      background: linear-gradient(135deg, #06b6d4, #0891b2);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .stats-card {
        padding: 1rem;
      }

      .stats-value {
        font-size: 1.5rem;
      }

      .stats-icon {
        width: 50px;
        height: 50px;
      }
    }
  `]
})
export class StatsCardComponent {
  @Input() data!: StatsCardData;
}
