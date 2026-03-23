import { Component, signal, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { LucideAngularModule, ChevronDown, LogIn, User, Briefcase, Building2 } from 'lucide-angular';
import { TranslationService, Language } from '../../data-access/translation.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    LucideAngularModule
  ],
  template: `
    <header class="bg-[#f8f9fa] fixed top-0 left-0 right-0 z-50 border-gray-200">
      <div class="max-w-7xl mx-auto px-6 sm:px-12">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <a routerLink="/" class="flex items-center">
              <img src="assets/logo.png" alt="SONARWA Life" class="h-14 object-contain" />
            </a>
          </div>

          <!-- Navigation Links -->
          <nav class="hidden md:flex space-x items-center h-full">
            <a 
              routerLink="/" 
              routerLinkActive="!text-red-800 font-semibold active-nav-link pointer-events-none" 
              [routerLinkActiveOptions]="{ exact: true }"
              class="relative text-gray-800 hover:text-red-800 px-3 flex items-center h-full text-base font-[500] transition-colors"
            >
              {{ ts.translate('nav.home') }}
            </a>
            <a 
              routerLink="/benefits" 
              routerLinkActive="!text-red-800 font-semibold active-nav-link pointer-events-none"
              class="relative text-gray-800 hover:text-red-800 px-3 flex items-center h-full text-base font-[500] transition-colors"
            >
              {{ ts.translate('nav.benefits') }}
            </a>
            <a 
              routerLink="/get-insurance" 
              routerLinkActive="!text-red-800 font-semibold active-nav-link pointer-events-none"
              class="relative text-gray-800 hover:text-red-800 px-3 flex items-center h-full text-base font-[500] transition-colors"
            >
              {{ ts.translate('nav.get_insurance') }}
            </a>
          </nav>

          <!-- Right Side Actions -->
          <div class="flex items-center space-x-4">
            
            <!-- Login Dropdown (desktop only) -->
            <div class="hidden md:block relative login-dropdown-container">
              <button 
                class="flex bg-red-800 hover:bg-red-900 text-white px-5 py-3 rounded-md font-medium items-center space-x-2 transition-colors focus:outline-none"
                (click)="toggleLoginDropdown()"
              >
                <span>{{ ts.translate('nav.login') }}</span>
                <lucide-icon [name]="logInIcon" size="18"></lucide-icon>
              </button>
              
              @if (showLoginDropdown()) {
                <div class="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg overflow-hidden z-50" style="border: 1px solid #e0e0e0;">
                  <div class="py-1">
                    <button 
                      (click)="navigateToLogin('customer')"
                      class="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                      style="color: #000;"
                    >
                      <lucide-icon [name]="userIcon" size="18" class="text-[#991a21]"></lucide-icon>
                      <span class="text-[#000] font-[400]">{{ ts.translate('nav.customer') }}</span>
                    </button>
                    <button 
                      (click)="navigateToLogin('staff')"
                      class="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                      style="color: #000;"
                    >
                      <lucide-icon [name]="briefcaseIcon" size="18" class="text-[#991a21]"></lucide-icon>
                      <span class="text-[#000] font-[400]">{{ ts.translate('nav.staff') }}</span>
                    </button>
      
                  </div>
                </div>
              }
            </div>

            <!-- Language Selector (desktop only) -->
            <div class="hidden md:block relative language-dropdown-container">
              <button 
                (click)="toggleLanguageDropdown()"
                class="flex items-center space-x-1 px-1.5 py-2 rounded-md bg-white text-xs font-medium transition-colors focus:border-3 focus:border-[#991b1b] focus:outline-none hover:bg-[#757e85] group"
                style="color: #757e85; border: 1px solid #757e85;"
                [style.borderColor]="showLanguageDropdown() ? '#c41e3a' : '#757e85'"
              >
                <img src="assets/flags/us.svg" alt="English" class="w-3 h-2 object-cover" *ngIf="ts.currentLanguage() === 'EN'" />
                <span *ngIf="ts.currentLanguage() !== 'EN'" class="w-5 h-4 bg-gray-200 block">
                  <img src="assets/flags/rw.svg" alt="Kinyarwanda" class="w-3 h-2 object-cover" />
                </span>
                <span style="color: #757e85" class="text-xs">{{ ts.currentLanguage() }}</span>
                <lucide-icon [name]="chevronDownIcon" size="12" class="group-hover:text-white text-[#757e85]"></lucide-icon>
              </button>
              
              @if (showLanguageDropdown()) {
                <div class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden z-50" style="border: 1px solid #e0e0e0;">
                  <div class="py-1">
                    <button 
                      (click)="selectLanguage('EN')"
                      class="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm"
                      style="color: #000;"
                    >
                      <img src="assets/flags/us.svg" alt="English" class="w-5 h-4 object-cover" />
                       <span class="text-[#000] font-[400]">English</span>
                    </button>
                    
                    <button 
                      (click)="selectLanguage('RW')"
                      class="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm"
                      style="color: #000;"
                    >
                      <img src="assets/flags/rw.svg" alt="Kinyarwanda" class="w-5 h-4 object-cover" />
                      <span class="text-[#000] font-[400]">Kinyarwanda</span>
                    </button>
                  </div>
                </div>
              }
            </div>

            <!-- Mobile menu button -->
            <button 
              (click)="toggleMobileMenu()"
              class="md:hidden p-2 rounded-md text-gray-700 hover:text-red-800 hover:bg-gray-100"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation -->
        @if (showMobileMenu()) {
          <div class="md:hidden border-t border-gray-200">
            <div class="px-2 pt-2 pb-3 space-y-1">
              <a 
                routerLink="/" 
                routerLinkActive="text-red-800 bg-red-50 font-semibold"
                [routerLinkActiveOptions]="{ exact: true }"
                class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-800 hover:bg-red-50"
              >
                {{ ts.translate('nav.home') }}
              </a>
              <a 
                routerLink="/benefits" 
                routerLinkActive="text-red-800 bg-red-50 font-semibold"
                class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-800 hover:bg-red-50"
              >
                {{ ts.translate('nav.benefits') }}
              </a>
              <a 
                routerLink="/get-insurance" 
                routerLinkActive="text-red-800 bg-red-50 font-semibold"
                class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-800 hover:bg-red-50"
              >
                {{ ts.translate('nav.get_insurance') }}
              </a>
            </div>
            <div class="flex items-center justify-between px-3 py-3 border-t border-gray-200">
              <!-- Mobile Login Dropdown -->
              <div class="relative login-dropdown-container">
                <button 
                  class="bg-red-800 hover:bg-red-900 text-white px-5 py-2 rounded-md font-medium flex items-center space-x-2 transition-colors focus:outline-none"
                  (click)="toggleLoginDropdown()"
                >
                  <span>{{ ts.translate('nav.login') }}</span>
                  <lucide-icon [name]="logInIcon" size="18"></lucide-icon>
                </button>
                @if (showLoginDropdown()) {
                  <div class="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg overflow-hidden z-50" style="border: 1px solid #e0e0e0;">
                    <div class="py-1">
                      <button 
                        (click)="navigateToLogin('customer')"
                        class="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                        style="color: #000;"
                      >
                        <lucide-icon [name]="userIcon" size="18" class="text-[#991a21]"></lucide-icon>
                        <span class="text-[#000] font-[400]">{{ ts.translate('nav.customer') }}</span>
                      </button>
                      <button 
                        (click)="navigateToLogin('staff')"
                        class="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                        style="color: #000;"
                      >
                        <lucide-icon [name]="briefcaseIcon" size="18" class="text-[#991a21]"></lucide-icon>
                        <span class="text-[#000] font-[400]">{{ ts.translate('nav.staff') }}</span>
                      </button>
                      <button 
                        (click)="navigateToLogin('partner')"
                        class="flex items-center space-x-3 w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                        style="color: #000;"
                      >
                        <lucide-icon [name]="buildingIcon" size="18" class="text-[#991a21]"></lucide-icon>
                        <span class="text-[#000] font-[400]">{{ ts.translate('nav.partner') || 'Partner' }}</span>
                      </button>
                    </div>
                  </div>
                }
              </div>
              <div class="relative language-dropdown-container">
                <button 
                  (click)="toggleLanguageDropdown()"
                  class="flex items-center space-x-1 px-1.5 py-2 rounded-md bg-white text-xs font-medium transition-colors focus:border-3 focus:border-[#991b1b] focus:outline-none hover:bg-[#757e85] group"
                  style="color: #757e85; border: 1px solid #757e85;"
                  [style.borderColor]="showLanguageDropdown() ? '#c41e3a' : '#757e85'"
                >
                  <img src="assets/flags/us.svg" alt="English" class="w-3 h-2 object-cover" *ngIf="ts.currentLanguage() === 'EN'" />
                  <span *ngIf="ts.currentLanguage() !== 'EN'" class="w-5 h-4 bg-gray-200 block"></span>
                  <span style="color: #757e85" class="text-xs">{{ ts.currentLanguage() }}</span>
                  <lucide-icon [name]="chevronDownIcon" size="12" class="group-hover:text-white text-[#757e85]"></lucide-icon>
                </button>
                @if (showLanguageDropdown()) {
                  <div class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden z-50" style="border: 1px solid #e0e0e0;">
                    <div class="py-1">
                      <button (click)="selectLanguage('EN')" class="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm" style="color: #000;">
                        <img src="assets/flags/us.svg" alt="English" class="w-5 h-4 object-cover" />
                        <span class="text-[#000] font-[400]">English</span>
                      </button>
                      <button (click)="selectLanguage('RW')" class="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm" style="color: #000;">
                        <img src="assets/flags/rw.svg" alt="Kinyarwanda" class="w-5 h-4 object-cover" />
                        <span class="text-[#000] font-[400]">Kinyarwanda</span>
                      </button>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        }
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    
    .active-nav-link::after {
      content: '';
      position: absolute;
      bottom: 0px; /* Overlap the header's 2px bottom border */
      left: 0;
      right: 0;
      height: 3px;
      background-color: #991b1b; /* text-red-800 hex value */
      z-index: 10;
      border-radius: 2px;
    }

    .language-dropdown-container button:hover lucide-icon svg {
  stroke: white;
}

    .language-dropdown-container button:hover,
    .language-dropdown-container button:hover span,
    .language-dropdown-container button:hover {
      background-color: #757e85 !important;
      color: white !important;
    }
  `]
})
export class HeaderComponent implements AfterViewInit {
  // Icons
  readonly logInIcon = LogIn;
  readonly chevronDownIcon = ChevronDown;
  readonly userIcon = User;
  readonly briefcaseIcon = Briefcase;
  readonly buildingIcon = Building2;

  // State
  showLanguageDropdown = signal(false);
  showMobileMenu = signal(false);
  showLoginDropdown = signal(false);
  
  public ts = inject(TranslationService);

  constructor(private router: Router) {}

  ngAfterViewInit() {
    // Close dropdowns when clicking outside - only in browser
    if (typeof document !== 'undefined') {
      document.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        if (!target.closest('.language-dropdown-container')) {
          this.showLanguageDropdown.set(false);
        }
        if (!target.closest('.login-dropdown-container')) {
          this.showLoginDropdown.set(false);
        }
      });
    }
  }

  toggleLanguageDropdown() {
    this.showLanguageDropdown.set(!this.showLanguageDropdown());
    this.showLoginDropdown.set(false);
  }

  toggleLoginDropdown() {
    this.showLoginDropdown.set(!this.showLoginDropdown());
    this.showLanguageDropdown.set(false);
  }

  toggleMobileMenu() {
    this.showMobileMenu.set(!this.showMobileMenu());
  }

  selectLanguage(language: string) {
    this.ts.setLanguage(language as Language);
    this.showLanguageDropdown.set(false);
  }

  navigateToLogin(type: string) {
    this.showLoginDropdown.set(false);
    // Navigate to login page with type parameter
    console.log('Navigate to login as:', type);
    this.router.navigate(['/login'], { queryParams: { type: type } });
  }
}
