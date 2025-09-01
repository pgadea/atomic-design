import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer__container">
        <!-- Main footer content -->
        <div class="footer__main">
          <!-- Company info -->
          <div class="footer__section">
            <h3 class="footer__title">{{ companyName }}</h3>
            <p class="footer__description">{{ description }}</p>
            
            <!-- Social media links -->
            <div class="footer__social" *ngIf="socialLinks.length > 0">
              <a 
                *ngFor="let social of socialLinks"
                [href]="social.url"
                class="footer__social-link"
                [title]="social.label"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path *ngIf="social.label === 'Facebook'" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  <path *ngIf="social.label === 'Twitter'" d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  <path *ngIf="social.label === 'LinkedIn'" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  <path *ngIf="social.label === 'Instagram'" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.781c-.49 0-.928-.175-1.297-.49-.368-.315-.49-.753-.49-1.243 0-.49.122-.928.49-1.243.369-.315.807-.49 1.297-.49s.928.175 1.297.49c.368.315.49.753.49 1.243 0 .49-.122.928-.49 1.243-.369.315-.807.49-1.297.49z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Navigation sections -->
          <div 
            *ngFor="let section of sections"
            class="footer__section"
          >
            <h4 class="footer__section-title">{{ section.title }}</h4>
            <ul class="footer__links">
              <li *ngFor="let link of section.links" class="footer__link-item">
                <a [href]="link.url" class="footer__link">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Footer bottom -->
        <div class="footer__bottom">
          <div class="footer__copyright">
            © {{ currentYear }} {{ companyName }}. All rights reserved.
          </div>
          <div class="footer__legal" *ngIf="legalLinks.length > 0">
            <a 
              *ngFor="let link of legalLinks; let last = last"
              [href]="link.url"
              class="footer__legal-link"
              [class.footer__legal-link--last]="last"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #1f2937;
      color: #f9fafb;
      padding: 3rem 0 1.5rem;
    }

    .footer__container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .footer__main {
      display: grid;
      grid-template-columns: 2fr repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer__section {
      display: flex;
      flex-direction: column;
    }

    .footer__title {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      color: white;
    }

    .footer__description {
      color: #d1d5db;
      line-height: 1.6;
      margin: 0 0 1.5rem 0;
    }

    .footer__social {
      display: flex;
      gap: 1rem;
    }

    .footer__social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      background-color: #374151;
      color: #f9fafb;
      border-radius: 0.375rem;
      transition: all 0.2s;
    }

    .footer__social-link:hover {
      background-color: #3b82f6;
      transform: translateY(-2px);
    }

    .footer__section-title {
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 1rem 0;
      color: white;
    }

    .footer__links {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .footer__link-item {
      margin-bottom: 0.5rem;
    }

    .footer__link {
      color: #d1d5db;
      text-decoration: none;
      transition: color 0.2s;
    }

    .footer__link:hover {
      color: #3b82f6;
    }

    .footer__bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1.5rem;
      border-top: 1px solid #374151;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .footer__copyright {
      color: #9ca3af;
      font-size: 0.875rem;
    }

    .footer__legal {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .footer__legal-link {
      color: #9ca3af;
      text-decoration: none;
      font-size: 0.875rem;
      transition: color 0.2s;
    }

    .footer__legal-link:hover {
      color: #d1d5db;
    }

    .footer__legal-link--last {
      margin-right: 0;
    }

    @media (max-width: 768px) {
      .footer__main {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .footer__bottom {
        flex-direction: column;
        text-align: center;
      }

      .footer__legal {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {
  @Input() companyName: string = 'Company Name';
  @Input() description: string = 'A brief description of your company and what you do.';
  @Input() sections: FooterSection[] = [];
  @Input() socialLinks: FooterLink[] = [];
  @Input() legalLinks: FooterLink[] = [];

  get currentYear(): number {
    return new Date().getFullYear();
  }
}
