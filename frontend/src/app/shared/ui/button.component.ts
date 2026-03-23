import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

type ButtonType = 'button' | 'submit' | 'reset';
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [class]="buttonClasses()"
      (click)="onClick()"
    >
      @if (loading()) {
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      }
      
      @if (icon() && iconPosition() === 'left') {
        <span class="icon-container" [class]="iconClasses()">{{ icon() }}</span>
      }
      
      <span class="button-text">
        <ng-content></ng-content>
      </span>
      
      @if (icon() && iconPosition() === 'right') {
        <span class="icon-container" [class]="iconClasses()">{{ icon() }}</span>
      }
    </button>
  `,
  styles: [`
    .button-base {
      @apply inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed;
    }
    
    .button-primary {
      @apply bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500;
    }
    
    .button-secondary {
      @apply bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500;
    }
    
    .button-ghost {
      @apply bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500;
    }
    
    .button-danger {
      @apply bg-red-600 text-white hover:bg-red-700 focus:ring-red-500;
    }
    
    .button-sm {
      @apply px-3 py-1.5 text-sm;
    }
    
    .button-md {
      @apply px-4 py-2 text-sm;
    }
    
    .button-lg {
      @apply px-6 py-3 text-base;
    }
    
    .icon-container {
      @apply flex-shrink-0;
    }
    
    .icon-left {
      @apply -ml-1 mr-2;
    }
    
    .icon-right {
      @apply ml-2 -mr-1;
    }
    
    .icon-only {
      @apply mx-0;
    }
    
    .button-text {
      @apply flex-1;
    }
  `]
})
export class ButtonComponent {
  // Inputs
  type = input<ButtonType>('button');
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);
  icon = input<string>('');
  iconPosition = input<'left' | 'right'>('left');
  fullWidth = input<boolean>(false);
  
  // Outputs
  click = output<void>();
  
  // Computed classes
  buttonClasses() {
    const base = 'button-base';
    const variant = `button-${this.variant()}`;
    const size = `button-${this.size()}`;
    const fullWidth = this.fullWidth() ? 'w-full' : '';
    
    return [base, variant, size, fullWidth].filter(Boolean).join(' ');
  }
  
  iconClasses() {
    const hasText = this.hasContent();
    
    if (this.iconPosition() === 'left') {
      return hasText ? 'icon-left' : 'icon-only';
    } else {
      return hasText ? 'icon-right' : 'icon-only';
    }
  }
  
  onClick() {
    if (!this.disabled() && !this.loading()) {
      this.click.emit();
    }
  }
  
  private hasContent(): boolean {
    // This is a simplified check - in a real implementation,
    // you might want to use ContentChild or other methods
    // to detect if there's actual content
    return true;
  }
}
