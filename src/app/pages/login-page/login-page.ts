import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Import only the most basic components that we know exist
import { ButtonComponent } from '../../atoms/button/button.component';
import { InputComponent } from '../../atoms/input/input.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonComponent,
    InputComponent,
    LabelComponent,
    IconComponent
  ],
  template: `
    <div class="login-page">
      <!-- Header with Navigation -->
      <header class="login-header">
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
              label="Showcase" 
              variant="primary" 
              size="sm"
              (pressed)="navigateTo('/showcase')">
            </app-button>
            <app-button 
              label="Dashboard" 
              variant="secondary" 
              size="sm"
              (pressed)="navigateTo('/dashboard')">
            </app-button>
          </nav>
        </div>
      </header>

      <!-- Main Content -->
      <main class="login-main">
        <div class="login-container">
          <!-- Login Form Section -->
          <div class="login-form-section">
            <div class="form-header">
              <h1>Welcome Back</h1>
              <p>Sign in to access your account and explore our component showcase</p>
            </div>

            <!-- Login Form -->
            <form class="login-form" (ngSubmit)="onLogin()" #loginForm="ngForm">
              <!-- Email Field -->
              <div class="form-field">
                <app-label text="Email Address" [required]="true"></app-label>
                <app-input
                  type="email"
                  placeholder="Enter your email"
                  [value]="loginData.email"
                  (valueChange)="loginData.email = $event"
                  [required]="true">
                </app-input>
              </div>

              <!-- Password Field -->
              <div class="form-field">
                <app-label text="Password" [required]="true"></app-label>
                <app-input
                  type="password"
                  placeholder="Enter your password"
                  [value]="loginData.password"
                  (valueChange)="loginData.password = $event"
                  [required]="true">
                </app-input>
              </div>

              <!-- Remember Me & Forgot Password -->
              <div class="form-options">
                <div class="remember-me">
                  <input 
                    type="checkbox" 
                    id="rememberMe"
                    [(ngModel)]="loginData.rememberMe"
                    name="rememberMe">
                  <label for="rememberMe">Remember me</label>
                </div>
                <a href="#" class="forgot-password">Forgot password?</a>
              </div>

              <!-- Login Button -->
              <app-button
                label="Sign In"
                variant="primary"
                size="lg"
                type="submit"
                [disabled]="!loginForm.valid || isLoading">
              </app-button>

              <!-- Divider -->
              <div class="divider"></div>

              <!-- Social Login -->
              <div class="social-login">
                <p>Or continue with</p>
                <div class="social-buttons">
                  <app-button
                    label="Google"
                    variant="secondary"
                    size="sm"
                    (pressed)="socialLogin('google')">
                  </app-button>
                  <app-button
                    label="GitHub"
                    variant="secondary"
                    size="sm"
                    (pressed)="socialLogin('github')">
                  </app-button>
                </div>
              </div>
            </form>

                                    <!-- Sign Up Link -->
                        <div class="signup-link">
                          <p>Don't have an account? <a href="/register">Sign up</a></p>
                        </div>
          </div>

          <!-- Info Section -->
          <div class="info-section">
            <h2>Component Showcase</h2>
            <p>Explore our complete atomic design system in the dedicated showcase page</p>
            
            <div class="info-content">
              <div class="info-card">
                <h3>🎨 Atomic Design System</h3>
                <p>Our component library follows atomic design principles with atoms, molecules, organisms, templates, and pages.</p>
                <app-button
                  label="View Full Showcase"
                  variant="primary"
                  size="lg"
                  (pressed)="navigateTo('/showcase')">
                </app-button>
              </div>

              <div class="info-card">
                <h3>🚀 Available Pages</h3>
                <ul>
                  <li><strong>Dashboard</strong> - Admin dashboard with stats and charts</li>
                  <li><strong>Products</strong> - Product listing with cards and filters</li>
                  <li><strong>Blog</strong> - Blog system with posts and categories</li>
                  <li><strong>Showcase</strong> - Complete component library</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="login-footer">
        <div class="footer-content">
          <p>&copy; 2024 Atomic Design System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      flex-direction: column;
    }

    .login-header {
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

    .login-main {
      flex: 1;
      padding: 2rem 0;
    }

    .login-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }

    .login-form-section {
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

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
    }

    .remember-me {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .remember-me input[type="checkbox"] {
      margin: 0;
    }

    .forgot-password {
      color: #3b82f6;
      text-decoration: none;
    }

    .forgot-password:hover {
      text-decoration: underline;
    }

    .divider {
      height: 1px;
      background-color: #e5e7eb;
      margin: 1rem 0;
    }

    .social-login {
      text-align: center;
    }

    .social-login p {
      color: #6b7280;
      margin: 0 0 1rem 0;
      font-size: 0.875rem;
    }

    .social-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .signup-link {
      text-align: center;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e5e7eb;
    }

    .signup-link a {
      color: #3b82f6;
      text-decoration: none;
      font-weight: 500;
    }

    .signup-link a:hover {
      text-decoration: underline;
    }

    .info-section {
      background: white;
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .info-section h2 {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 0.5rem 0;
      text-align: center;
    }

    .info-section > p {
      color: #6b7280;
      text-align: center;
      margin: 0 0 2rem 0;
    }

    .info-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .info-card {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 0.75rem;
      padding: 1.5rem;
    }

    .info-card h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #374151;
      margin: 0 0 1rem 0;
    }

    .info-card p {
      color: #6b7280;
      margin: 0 0 1.5rem 0;
      line-height: 1.6;
    }

    .info-card ul {
      margin: 0 0 1.5rem 0;
      padding-left: 1.5rem;
      color: #6b7280;
    }

    .info-card li {
      margin-bottom: 0.5rem;
      line-height: 1.5;
    }

    .info-card strong {
      color: #374151;
    }

    .login-footer {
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
      .login-container {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 1rem;
      }

      .form-options {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }

      .social-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class LoginPageComponent {
  loginData = {
    email: '',
    password: '',
    rememberMe: false
  };

  isLoading = false;

  constructor(private router: Router) {}

  onLogin(): void {
    if (this.loginData.email && this.loginData.password) {
      this.isLoading = true;
      
      // Simulate login process
      setTimeout(() => {
        this.isLoading = false;
        alert('Login successful! Redirecting to dashboard...');
        this.router.navigate(['/dashboard']);
      }, 1500);
    } else {
      alert('Please fill in all required fields');
    }
  }

  socialLogin(provider: string): void {
    alert(`Logging in with ${provider}...`);
  }

  showSignupModal(): void {
    alert('Signup functionality would be implemented here');
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }
}
