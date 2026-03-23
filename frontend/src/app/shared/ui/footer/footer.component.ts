import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Home, LogIn, LayoutDashboard, Heart, Mail, Phone, MapPin, Clock, Linkedin, Youtube, Twitter, PiggyBank, Cross, Users, Briefcase, Shield, GraduationCap, HeartPulse, Building2, TrendingUp, X } from 'lucide-angular';
import { TranslationService } from '../../data-access/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <footer class="bg-[#991a21] text-white">
      <!-- Main Footer Content -->
      <div class="max-w-7xl mx-auto px-6 sm:px-12 pb-12 pt-16">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <!-- Quick Links -->
          <div>
            <h3 class="text-lg font-bold mb-6">{{ ts.translate('footer.quick_links') }}</h3>
            <ul class="space-y-4">
              <li>
                <a routerLink="/" class="flex items-center gap-3 hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="homeIcon" size="16"></lucide-icon>
                  <span class="text-sm font-[500]">{{ ts.translate('nav.home') }}</span>
                </a>
              </li>
              <li>
                <a href="#login" class="flex items-center gap-3 hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="loginIcon" size="16"></lucide-icon>
                  <span class="text-sm font-[500]">{{ ts.translate('nav.login') }}</span>
                </a>
              </li>
              <li>
                <a href="#dashboard" class="flex items-center gap-3 hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="dashboardIcon" size="16"></lucide-icon>
                  <span class="text-sm font-[500]">{{ ts.translate('footer.dashboard') }}</span>
                </a>
              </li>
              <li>
                <a routerLink="/group-medical" class="flex items-center gap-3 hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="heartPulse" size="16"></lucide-icon>
                  <span class="text-sm font-[500]">{{ ts.translate('footer.declaration_form') }}</span>
                </a>
              </li>
              <li>
                <a href="#contact" class="flex items-center gap-3 hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="mailIcon" size="16"></lucide-icon>
                  <span class="text-sm font-[500]">{{ ts.translate('footer.contact_us') }}</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Our Products -->
          <div>
            <h3 class="text-lg font-bold mb-6">{{ ts.translate('footer.our_products') }}</h3>
            <ul class="space-y-2">
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="piggyBankIcon" size="16"></lucide-icon>{{ ts.translate('footer.personal_pension') }}</a></li>
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="heartIcon" size="16"></lucide-icon>{{ ts.translate('footer.funeral_insurance') }}</a></li>
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="usersIcon" size="16"></lucide-icon>{{ ts.translate('footer.family_protection') }}</a></li>
              <li><a routerLink="/group-medical" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="heartPulse" size="16"></lucide-icon>{{ ts.translate('footer.group_medical') }}</a></li>
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="policyIcon" size="16"></lucide-icon>{{ ts.translate('footer.group_life_policy') }}</a></li>
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="trendingUp" size="16"></lucide-icon>{{ ts.translate('footer.loan_protection') }}</a></li>
              <li><a href="#" class="flex items-center gap-3 text-sm hover:text-gray-200 transition-colors"><lucide-icon [name]="graduationCapIcon" size="16"></lucide-icon>{{ ts.translate('footer.education_endowment') }}</a></li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h3 class="text-lg font-bold mb-6">{{ ts.translate('footer.contact_info') }}</h3>
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <lucide-icon [name]="mapPinIcon" size="20" class="mt-0 flex-shrink-0"></lucide-icon>
                <span class="text-sm">{{ ts.translate('footer.address') }}</span>
              </li>
              <li class="flex items-start gap-3">
                <lucide-icon [name]="phoneIcon" size="18" class="mt-0 flex-shrink-0"></lucide-icon>
                <a href="tel:+250788500144" class="hover:text-gray-200 transition-colors text-sm">(+250) 788 500 144</a>
              </li>
              <li class="flex items-start gap-3">
                <lucide-icon [name]="mailIcon" size="18" class="mt-0 flex-shrink-0"></lucide-icon>
                <a href="mailto:info.life@sonarwa.co.rw" class="hover:text-gray-200 text-sm transition-colors">info.life@sonarwa.co.rw</a>
              </li>
              <li class="flex items-start gap-3">
                <lucide-icon [name]="clockIcon" size="18" class="mt-0 flex-shrink-0"></lucide-icon>
                <span class="text-sm">{{ ts.translate('footer.working_hours') }}</span>
              </li>
              <li class="flex items-center gap-4 pt-2">
                <a href="#" class="hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="x" size="22"></lucide-icon>
                </a>
                <a href="#" class="hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="linkedinIcon" size="22"></lucide-icon>
                </a>
                <a href="#" class="hover:text-gray-200 transition-colors">
                  <lucide-icon [name]="youtubeIcon" size="22"></lucide-icon>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Footer -->
      <div class="max-w-7xl mx-auto px-6 sm:px-12"><div class="border-t border-white/20"></div></div>
        <div class="max-w-7xl mx-auto px-6 sm:px-12 py-8 pb-16">
          <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-sm text-gray-200">{{ ts.translate('footer.rights_reserved') }}</p>
            <div class="flex gap-6">
              <a href="#" class="hover:text-gray-200 text-sm transition-colors">{{ ts.translate('footer.privacy_policy') }}</a>
              <a href="#" class="hover:text-gray-200 text-sm transition-colors">{{ ts.translate('footer.terms_of_service') }}</a>
              <a href="#" class="hover:text-gray-200 text-sm transition-colors">{{ ts.translate('footer.cookie_policy') }}</a>
            </div>
          </div>
        </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {
  // Icons
  readonly homeIcon = Home;
  readonly loginIcon = LogIn;
  readonly dashboardIcon = LayoutDashboard;
  readonly heartIcon = Heart;
  readonly mailIcon = Mail;
  readonly phoneIcon = Phone;
  readonly mapPinIcon = MapPin;
  readonly clockIcon = Clock;
  readonly linkedinIcon = Linkedin;
  readonly youtubeIcon = Youtube;
  readonly twitterIcon = Twitter;
  readonly piggyBankIcon = PiggyBank;
  readonly crossIcon = Cross;
  readonly usersIcon = Users;
  readonly briefcaseIcon = Briefcase;
  readonly shieldIcon = Shield;
  readonly graduationCapIcon = GraduationCap;
  readonly heartPulse = HeartPulse;
  readonly policyIcon = Building2;
  readonly trendingUp = TrendingUp
  readonly x = X;

  protected ts = inject(TranslationService);
}
