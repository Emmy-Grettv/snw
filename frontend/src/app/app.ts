import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { HeaderComponent } from './shared/ui/header/header.component';
import { FooterComponent } from './shared/ui/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  constructor(private router: Router) {}

  get showFooter(): boolean {
    return !this.router.url.startsWith('/login');
  }

  get isLoginPage(): boolean {
    return this.router.url.startsWith('/login');
  }

  get showPadding(): boolean {
    return !this.router.url.startsWith('/login');
  }

  getStarted() {
    console.log('Get Started clicked');
    // Navigate to get-started page or show modal
  }

  learnMore() {
    console.log('Learn More clicked');
    // Navigate to learn-more page or scroll to section
  }
}
