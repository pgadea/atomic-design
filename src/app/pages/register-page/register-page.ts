import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Import components
import { ButtonComponent } from '../../atoms/button/button.component';
import { InputComponent } from '../../atoms/input/input.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { CheckboxComponent } from '../../atoms/checkbox/checkbox.component';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonComponent,
    InputComponent,
    LabelComponent,
    IconComponent,
    CheckboxComponent
  ],
  template: `
    <div class="register-page">
      <!-- Header with Navigation -->
      <header class="register-header">
        <div class="header-content">
          <div class="logo">
            <app-icon name="shield" size="lg"></app-icon>
            <span>Atomic Design System</span>
          </div>
          <nav class="header-nav">
            <app-button 
              label="Home" 
              variant="secondary" 
              size="sm"
              (pressed)="navigateTo('/')">
            </app-button>
            <app-button 
              label="Login" 
              variant="secondary" 
              size="sm"
              (pressed)="navigateTo('/login')">
            </app-button>
            <app-button 
              label="Showcase" 
              variant="primary" 
              size="sm"
              (pressed)="navigateTo('/showcase')">
            </app-button>
          </nav>
        </div>
      </header>

      <!-- Main Content -->
      <main class="register-main">
        <div class="register-container">
          <!-- Registration Form Section -->
          <div class="register-form-section">
            <div class="form-header">
              <h1>Create Account</h1>
              <p>Join our community and start building amazing applications</p>
            </div>

            <!-- Registration Form -->
            <form class="register-form" (ngSubmit)="onRegister()" #registerForm="ngForm">
              <!-- Personal Information -->
              <div class="form-section">
                <h3>Personal Information</h3>
                
                <div class="form-row">
                  <div class="form-field">
                    <app-label text="First Name" [required]="true"></app-label>
                    <app-input
                      placeholder="Enter your first name"
                      [value]="registerData.firstName"
                      (valueChange)="registerData.firstName = $event"
                      [required]="true">
                    </app-input>
                  </div>
                  
                  <div class="form-field">
                    <app-label text="Last Name" [required]="true"></app-label>
                    <app-input
                      placeholder="Enter your last name"
                      [value]="registerData.lastName"
                      (valueChange)="registerData.lastName = $event"
                      [required]="true">
                    </app-input>
                  </div>
                </div>

                <div class="form-field">
                  <app-label text="Email Address" [required]="true"></app-label>
                  <app-input
                    type="email"
                    placeholder="Enter your email address"
                    [value]="registerData.email"
                    (valueChange)="registerData.email = $event"
                    [required]="true">
                  </app-input>
                </div>

                <div class="form-field">
                  <app-label text="Phone Number"></app-label>
                  <app-input
                    type="tel"
                    placeholder="Enter your phone number (optional)"
                    [value]="registerData.phone"
                    (valueChange)="registerData.phone = $event">
                  </app-input>
                </div>
              </div>

              <!-- Account Security -->
              <div class="form-section">
                <h3>Account Security</h3>
                
                <div class="form-field">
                  <app-label text="Password" [required]="true"></app-label>
                  <app-input
                    type="password"
                    placeholder="Create a strong password"
                    [value]="registerData.password"
                    (valueChange)="registerData.password = $event"
                    [required]="true">
                  </app-input>
                  <div class="password-strength">
                    <div class="strength-bar">
                      <div class="strength-fill" [class]="passwordStrengthClass"></div>
                    </div>
                    <span class="strength-text">{{ passwordStrengthText }}</span>
                  </div>
                </div>

                <div class="form-field">
                  <app-label text="Confirm Password" [required]="true"></app-label>
                  <app-input
                    type="password"
                    placeholder="Confirm your password"
                    [value]="registerData.confirmPassword"
                    (valueChange)="registerData.confirmPassword = $event"
                    [required]="true">
                  </app-input>
                  <div class="password-match" *ngIf="registerData.confirmPassword">
                    <span [class]="passwordsMatch ? 'match-success' : 'match-error'">
                      {{ passwordsMatch ? '✓ Passwords match' : '✗ Passwords do not match' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Preferences -->
              <div class="form-section">
                <h3>Preferences</h3>
                
                <div class="form-field">
                  <app-label text="Account Type"></app-label>
                  <select 
                    [(ngModel)]="registerData.accountType" 
                    name="accountType"
                    class="form-select">
                    <option value="personal">Personal Account</option>
                    <option value="business">Business Account</option>
                    <option value="developer">Developer Account</option>
                  </select>
                </div>

                <div class="form-field">
                  <app-label text="Newsletter Subscription"></app-label>
                  <div class="checkbox-group">
                    <app-checkbox 
                      label="Subscribe to our newsletter for updates and tips"
                      [(ngModel)]="registerData.newsletter"
                      name="newsletter">
                    </app-checkbox>
                  </div>
                </div>

                <div class="form-field">
                  <app-label text="Marketing Communications"></app-label>
                  <div class="checkbox-group">
                    <app-checkbox 
                      label="Receive promotional emails and offers"
                      [(ngModel)]="registerData.marketing"
                      name="marketing">
                    </app-checkbox>
                  </div>
                </div>
              </div>

              <!-- Terms and Conditions -->
              <div class="form-section">
                <div class="form-field">
                  <div class="checkbox-group">
                    <app-checkbox 
                      label="I agree to the Terms of Service and Privacy Policy"
                      [(ngModel)]="registerData.termsAccepted"
                      name="termsAccepted"
                      [required]="true">
                    </app-checkbox>
                  </div>
                  <div class="terms-links">
                    <a href="#" (click)="showTerms()">Terms of Service</a> • 
                    <a href="#" (click)="showPrivacy()">Privacy Policy</a>
                  </div>
                </div>
              </div>

              <!-- Submit Button -->
              <app-button
                label="Create Account"
                variant="primary"
                size="lg"
                type="submit"
                [disabled]="!registerForm.valid || !passwordsMatch || isLoading">
              </app-button>

              <!-- Divider -->
              <div class="divider">
                <span>or</span>
              </div>

              <!-- Social Registration -->
              <div class="social-register">
                <p>Sign up with</p>
                <div class="social-buttons">
                  <app-button
                    label="Google"
                    variant="secondary"
                    size="sm"
                    (pressed)="socialRegister('google')">
                  </app-button>
                  <app-button
                    label="GitHub"
                    variant="secondary"
                    size="sm"
                    (pressed)="socialRegister('github')">
                  </app-button>
                  <app-button
                    label="LinkedIn"
                    variant="secondary"
                    size="sm"
                    (pressed)="socialRegister('linkedin')">
                  </app-button>
                </div>
              </div>
            </form>

            <!-- Login Link -->
            <div class="login-link">
              <p>Already have an account? <a href="/login">Sign in</a></p>
            </div>
          </div>

          <!-- Benefits Section -->
          <div class="benefits-section">
            <h2>Why Join Us?</h2>
            <p>Discover the benefits of becoming part of our community</p>
            
            <div class="benefits-content">
              <div class="benefit-card">
                <div class="benefit-icon">🚀</div>
                <h3>Fast Development</h3>
                <p>Build applications faster with our comprehensive component library and design system.</p>
              </div>

              <div class="benefit-card">
                <div class="benefit-icon">🎨</div>
                <h3>Beautiful Design</h3>
                <p>Create stunning user interfaces with our professionally designed atomic components.</p>
              </div>

              <div class="benefit-card">
                <div class="benefit-icon">🔧</div>
                <h3>Developer Tools</h3>
                <p>Access powerful development tools, documentation, and community support.</p>
              </div>

              <div class="benefit-card">
                <div class="benefit-icon">📱</div>
                <h3>Responsive & Accessible</h3>
                <p>All components are mobile-first, responsive, and follow accessibility best practices.</p>
              </div>

              <div class="benefit-card">
                <div class="benefit-icon">🌐</div>
                <h3>Cross-Platform</h3>
                <p>Use our components across web, mobile, and desktop applications seamlessly.</p>
              </div>

              <div class="benefit-card">
                <div class="benefit-icon">💡</div>
                <h3>Community Support</h3>
                <p>Join a community of developers and designers sharing knowledge and best practices.</p>
              </div>
            </div>

            <div class="stats-preview">
              <h3>Community Stats</h3>
              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-number">10K+</div>
                  <div class="stat-label">Developers</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">50+</div>
                  <div class="stat-label">Components</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">99.9%</div>
                  <div class="stat-label">Uptime</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">24/7</div>
                  <div class="stat-label">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="register-footer">
        <div class="footer-content">
          <p>&copy; 2024 Atomic Design System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .register-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      flex-direction: column;
    }

    .register-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding: 1rem 0;
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .header-nav {
      display: flex;
      gap: 1rem;
    }

    .register-main {
      flex: 1;
      padding: 2rem 0;
    }

    .register-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }

    .register-form-section {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
      height: fit-content;
    }

    .form-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .form-header h1 {
      font-size: 2rem;
      font-weight: 700;
      color: #1f2937;
      margin: 0 0 0.5rem 0;
    }

    .form-header p {
      color: #6b7280;
      margin: 0;
    }

    .register-form {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .form-section {
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.5rem;
      background: #f9fafb;
    }

    .form-section h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #374151;
      margin: 0 0 1rem 0;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e5e7eb;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .form-field:last-child {
      margin-bottom: 0;
    }

    .form-select {
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      background: white;
      color: #374151;
    }

    .form-select:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .checkbox-group {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }

    .password-strength {
      margin-top: 0.5rem;
    }

    .strength-bar {
      height: 4px;
      background: #e5e7eb;
      border-radius: 2px;
      overflow: hidden;
      margin-bottom: 0.25rem;
    }

    .strength-fill {
      height: 100%;
      transition: all 0.3s ease;
      border-radius: 2px;
    }

    .strength-fill.weak {
      background: #ef4444;
      width: 25%;
    }

    .strength-fill.fair {
      background: #f59e0b;
      width: 50%;
    }

    .strength-fill.good {
      background: #10b981;
      width: 75%;
    }

    .strength-fill.strong {
      background: #059669;
      width: 100%;
    }

    .strength-text {
      font-size: 0.75rem;
      color: #6b7280;
    }

    .password-match {
      margin-top: 0.5rem;
      font-size: 0.875rem;
    }

    .match-success {
      color: #059669;
    }

    .match-error {
      color: #dc2626;
    }

    .terms-links {
      margin-top: 0.5rem;
      font-size: 0.875rem;
    }

    .terms-links a {
      color: #3b82f6;
      text-decoration: none;
    }

    .terms-links a:hover {
      text-decoration: underline;
    }

    .divider {
      text-align: center;
      position: relative;
      margin: 1.5rem 0;
    }

    .divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #e5e7eb;
    }

    .divider span {
      background: white;
      padding: 0 1rem;
      color: #6b7280;
      font-size: 0.875rem;
    }

    .social-register {
      text-align: center;
    }

    .social-register p {
      color: #6b7280;
      margin: 0 0 1rem 0;
      font-size: 0.875rem;
    }

    .social-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .login-link {
      text-align: center;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e5e7eb;
    }

    .login-link a {
      color: #3b82f6;
      text-decoration: none;
      font-weight: 500;
    }

    .login-link a:hover {
      text-decoration: underline;
    }

    .benefits-section {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .benefits-section h2 {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 0.5rem 0;
      text-align: center;
    }

    .benefits-section > p {
      color: #6b7280;
      text-align: center;
      margin: 0 0 2rem 0;
    }

    .benefits-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .benefit-card {
      text-align: center;
      padding: 1.5rem;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .benefit-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .benefit-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .benefit-card h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #374151;
      margin: 0 0 0.75rem 0;
    }

    .benefit-card p {
      color: #6b7280;
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .stats-preview {
      text-align: center;
      padding: 1.5rem;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
    }

    .stats-preview h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #374151;
      margin: 0 0 1rem 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      font-size: 1.5rem;
      font-weight: 700;
      color: #3b82f6;
      margin-bottom: 0.25rem;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .register-footer {
      margin-top: auto;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding: 1rem 0;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      color: white;
      padding: 0 2rem;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .register-container {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 1rem;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .social-buttons {
        flex-direction: column;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class RegisterPageComponent {
  registerData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    accountType: 'personal',
    newsletter: false,
    marketing: false,
    termsAccepted: false
  };

  isLoading = false;

  constructor(private router: Router) {}

  get passwordStrengthClass(): string {
    const password = this.registerData.password;
    if (!password) return '';
    
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const length = password.length;

    let score = 0;
    if (hasLower) score++;
    if (hasUpper) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;
    if (length >= 8) score++;

    if (score <= 1) return 'weak';
    if (score <= 2) return 'fair';
    if (score <= 3) return 'good';
    return 'strong';
  }

  get passwordStrengthText(): string {
    const strength = this.passwordStrengthClass;
    switch (strength) {
      case 'weak': return 'Weak password';
      case 'fair': return 'Fair password';
      case 'good': return 'Good password';
      case 'strong': return 'Strong password';
      default: return '';
    }
  }

  get passwordsMatch(): boolean {
    return this.registerData.password === this.registerData.confirmPassword && 
           this.registerData.password.length > 0;
  }

  onRegister(): void {
    if (this.validateForm()) {
      this.isLoading = true;
      
      // Simulate registration process
      setTimeout(() => {
        this.isLoading = false;
        alert('Registration successful! Welcome to our community.');
        this.router.navigate(['/dashboard']);
      }, 2000);
    } else {
      alert('Please fill in all required fields and ensure passwords match.');
    }
  }

  validateForm(): boolean {
    return !!(
      this.registerData.firstName &&
      this.registerData.lastName &&
      this.registerData.email &&
      this.registerData.password &&
      this.registerData.confirmPassword &&
      this.passwordsMatch &&
      this.registerData.termsAccepted
    );
  }

  socialRegister(provider: string): void {
    alert(`Registration with ${provider} would be implemented here`);
  }

  showTerms(): void {
    alert('Terms of Service would be displayed here');
  }

  showPrivacy(): void {
    alert('Privacy Policy would be displayed here');
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
