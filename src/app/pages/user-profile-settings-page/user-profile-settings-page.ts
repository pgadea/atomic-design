import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  location: string;
  website: string;
  avatarUrl: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    timezone: string;
    notifications: boolean;
    newsletter: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
    lastLogin: Date;
    loginHistory: Array<{
      date: Date;
      device: string;
      location: string;
      ip: string;
    }>;
  };
}

@Component({
  selector: 'app-user-profile-settings-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile-settings-page.html',
  styleUrls: ['./user-profile-settings-page.css']
})
export class UserProfileSettingsPageComponent implements OnInit {
  userProfile: UserProfile = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Full-stack developer passionate about creating user-friendly applications with modern technologies.',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    avatarUrl: 'https://picsum.photos/150/150?random=1',
    socialLinks: {
      twitter: '@johndoe',
      linkedin: 'linkedin.com/in/johndoe',
      github: 'github.com/johndoe',
      instagram: '@johndoe.dev'
    },
    preferences: {
      theme: 'light',
      language: 'en',
      timezone: 'America/Los_Angeles',
      notifications: true,
      newsletter: false
    },
    security: {
      twoFactorEnabled: false,
      lastLogin: new Date(),
      loginHistory: [
        {
          date: new Date('2024-01-15T10:30:00'),
          device: 'Chrome on Windows 11',
          location: 'San Francisco, CA',
          ip: '192.168.1.100'
        },
        {
          date: new Date('2024-01-14T15:45:00'),
          device: 'Safari on iPhone 15',
          location: 'San Francisco, CA',
          ip: '192.168.1.101'
        }
      ]
    }
  };

  isEditing = false;
  tempProfile: UserProfile = { ...this.userProfile };
  showAvatarUpload = false;
  selectedFile: File | null = null;
  previewUrl: string | null = null;

  // Form validation states
  formErrors: { [key: string]: string } = {};
  isSubmitting = false;

  ngOnInit() {
    this.resetTempProfile();
  }

  resetTempProfile() {
    this.tempProfile = { ...this.userProfile };
    this.formErrors = {};
  }

  startEditing() {
    this.isEditing = true;
    this.resetTempProfile();
  }

  cancelEditing() {
    this.isEditing = false;
    this.resetTempProfile();
    this.showAvatarUpload = false;
    this.selectedFile = null;
    this.previewUrl = null;
  }

  saveProfile() {
    if (this.validateForm()) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        this.userProfile = { ...this.tempProfile };
        if (this.selectedFile && this.previewUrl) {
          this.userProfile.avatarUrl = this.previewUrl;
        }
        this.isEditing = false;
        this.isSubmitting = false;
        this.showAvatarUpload = false;
        this.selectedFile = null;
        this.previewUrl = null;
        
        // Show success message
        this.showSuccessMessage('Profile updated successfully!');
      }, 1000);
    }
  }

  validateForm(): boolean {
    this.formErrors = {};

    if (!this.tempProfile.firstName.trim()) {
      this.formErrors['firstName'] = 'First name is required';
    }

    if (!this.tempProfile.lastName.trim()) {
      this.formErrors['lastName'] = 'Last name is required';
    }

    if (!this.tempProfile.email.trim()) {
      this.formErrors['email'] = 'Email is required';
    } else if (!this.isValidEmail(this.tempProfile.email)) {
      this.formErrors['email'] = 'Please enter a valid email address';
    }

    if (this.tempProfile.website && !this.isValidUrl(this.tempProfile.website)) {
      this.formErrors['website'] = 'Please enter a valid URL';
    }

    return Object.keys(this.formErrors).length === 0;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  onAvatarClick() {
    if (this.isEditing) {
      this.showAvatarUpload = !this.showAvatarUpload;
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeAvatar() {
    this.selectedFile = null;
    this.previewUrl = null;
    this.tempProfile.avatarUrl = '';
  }

  updateSocialLink(platform: keyof UserProfile['socialLinks'], value: string) {
    if (this.tempProfile.socialLinks) {
      this.tempProfile.socialLinks[platform] = value;
    }
  }

  updatePreference(key: keyof UserProfile['preferences'], value: any) {
    if (this.tempProfile.preferences) {
      (this.tempProfile.preferences as any)[key] = value;
    }
  }

  toggleTwoFactor() {
    this.tempProfile.security.twoFactorEnabled = !this.tempProfile.security.twoFactorEnabled;
  }

  showSuccessMessage(message: string) {
    // In a real app, you'd use a toast service
    console.log('Success:', message);
    // You could also implement a toast notification here
  }

  getFullName(): string {
    return `${this.userProfile.firstName} ${this.userProfile.lastName}`;
  }

  getInitials(): string {
    return `${this.userProfile.firstName.charAt(0)}${this.userProfile.lastName.charAt(0)}`.toUpperCase();
  }

  getThemeIcon(): string {
    switch (this.userProfile.preferences.theme) {
      case 'light': return '☀️';
      case 'dark': return '🌙';
      case 'auto': return '🔄';
      default: return '☀️';
    }
  }

  getLanguageName(code: string): string {
    const languages: { [key: string]: string } = {
      'en': 'English',
      'es': 'Spanish',
      'fr': 'French',
      'de': 'German',
      'ja': 'Japanese',
      'zh': 'Chinese'
    };
    return languages[code] || code;
  }

  getTimezoneName(code: string): string {
    const timezones: { [key: string]: string } = {
      'America/Los_Angeles': 'Pacific Time (PT)',
      'America/New_York': 'Eastern Time (ET)',
      'Europe/London': 'Greenwich Mean Time (GMT)',
      'Europe/Paris': 'Central European Time (CET)',
      'Asia/Tokyo': 'Japan Standard Time (JST)'
    };
    return timezones[code] || code;
  }
}
