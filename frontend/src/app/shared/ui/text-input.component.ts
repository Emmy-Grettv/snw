import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type TextInputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="form-group">
      @if (label()) {
        <label [for]="inputId()" class="block text-sm font-medium text-gray-700 mb-1">
          {{ label() }}
          @if (required()) {
            <span class="text-red-500">*</span>
          }
        </label>
      }
      
      <input
        [id]="inputId()"
        [type]="type()"
        [placeholder]="placeholder()"
        [value]="value()"
        [disabled]="disabled()"
        [required]="required()"
        [class]="inputClasses()"
        (input)="onInput($event)"
        (blur)="onBlur()"
        (focus)="onFocus()"
      />
      
      @if (errorMessage() && showError()) {
        <p class="mt-1 text-sm text-red-600">{{ errorMessage() }}</p>
      }
      
      @if (hint() && !errorMessage()) {
        <p class="mt-1 text-sm text-gray-500">{{ hint() }}</p>
      }
    </div>
  `,
  styles: [`
    .form-group {
      @apply w-full;
    }
    
    .input-base {
      @apply block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400;
      @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500;
      @apply transition-colors duration-200;
    }
    
    .input-error {
      @apply border-red-300 text-red-900 placeholder-red-300;
      @apply focus:ring-red-500 focus:border-red-500;
    }
    
    .input-disabled {
      @apply bg-gray-50 text-gray-500 cursor-not-allowed;
    }
  `]
})
export class TextInputComponent {
  // Inputs
  label = input<string>('');
  placeholder = input<string>('');
  type = input<TextInputType>('text');
  value = input<string>('');
  disabled = input<boolean>(false);
  required = input<boolean>(false);
  errorMessage = input<string>('');
  hint = input<string>('');
  
  // Internal state
  showError = signal(false);
  isFocused = signal(false);
  
  // Generate unique ID for accessibility
  inputId = input(() => `text-input-${Math.random().toString(36).substr(2, 9)}`);
  
  // Outputs
  valueChange = output<string>();
  blur = output<void>();
  focus = output<void>();
  
  // Computed classes
  inputClasses() {
    const base = 'input-base';
    const error = this.errorMessage() && this.showError() ? 'input-error' : '';
    const disabled = this.disabled() ? 'input-disabled' : '';
    
    return [base, error, disabled].filter(Boolean).join(' ');
  }
  
  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
    this.showError.set(true);
  }
  
  onBlur() {
    this.isFocused.set(false);
    this.blur.emit();
    this.showError.set(true);
  }
  
  onFocus() {
    this.isFocused.set(true);
    this.focus.emit();
  }
}
