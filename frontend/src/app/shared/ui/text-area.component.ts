import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-area',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="form-group">
      @if (label()) {
        <label [for]="textareaId()" class="block text-sm font-medium text-gray-700 mb-1">
          {{ label() }}
          @if (required()) {
            <span class="text-red-500">*</span>
          }
        </label>
      }
      
      <textarea
        [id]="textareaId()"
        [placeholder]="placeholder()"
        [value]="value()"
        [disabled]="disabled()"
        [required]="required()"
        [rows]="rows()"
        [cols]="cols()"
        [class]="textareaClasses()"
        (input)="onInput($event)"
        (blur)="onBlur()"
        (focus)="onFocus()"
        #textarea
      ></textarea>
      
      @if (showCharacterCount() && maxLength()) {
        <div class="mt-1 text-sm text-gray-500 text-right">
          {{ characterCount() }}/{{ maxLength() }}
        </div>
      }
      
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
    
    .textarea-base {
      @apply block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400;
      @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500;
      @apply transition-colors duration-200 resize-y;
    }
    
    .textarea-error {
      @apply border-red-300 text-red-900 placeholder-red-300;
      @apply focus:ring-red-500 focus:border-red-500;
    }
    
    .textarea-disabled {
      @apply bg-gray-50 text-gray-500 cursor-not-allowed;
    }
    
    .auto-resize {
      resize: none;
      overflow: hidden;
    }
  `]
})
export class TextAreaComponent {
  // Inputs
  label = input<string>('');
  placeholder = input<string>('');
  value = input<string>('');
  disabled = input<boolean>(false);
  required = input<boolean>(false);
  errorMessage = input<string>('');
  hint = input<string>('');
  rows = input<number>(4);
  cols = input<number>(0);
  maxLength = input<number>(0);
  showCharacterCount = input<boolean>(false);
  autoResize = input<boolean>(false);
  
  // Internal state
  showError = signal(false);
  isFocused = signal(false);
  characterCount = signal(0);
  
  // Generate unique ID for accessibility
  textareaId = input(() => `textarea-${Math.random().toString(36).substr(2, 9)}`);
  
  // Outputs
  valueChange = output<string>();
  blur = output<void>();
  focus = output<void>();
  
  // Computed classes
  textareaClasses() {
    const base = 'textarea-base';
    const error = this.errorMessage() && this.showError() ? 'textarea-error' : '';
    const disabled = this.disabled() ? 'textarea-disabled' : '';
    const autoResize = this.autoResize() ? 'auto-resize' : '';
    
    return [base, error, disabled, autoResize].filter(Boolean).join(' ');
  }
  
  constructor() {
    // Initialize character count
    this.characterCount.set(this.value()?.length || 0);
  }
  
  onInput(event: Event) {
    const target = event.target as HTMLTextAreaElement;
    const newValue = target.value;
    
    // Enforce maxLength if set
    if (this.maxLength() && newValue.length > this.maxLength()) {
      target.value = newValue.substring(0, this.maxLength());
      this.valueChange.emit(target.value);
      this.characterCount.set(this.maxLength());
    } else {
      this.valueChange.emit(newValue);
      this.characterCount.set(newValue.length);
    }
    
    this.showError.set(true);
    
    if (this.autoResize()) {
      this.adjustHeight();
    }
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
  
  private adjustHeight() {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    }
  }
}
