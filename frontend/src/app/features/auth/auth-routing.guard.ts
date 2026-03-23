import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/data-access/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.authState().isAuthenticated) {
    return true;
  }

  // Redirect to login page with return URL
  return router.parseUrl('/login?returnUrl=' + encodeURIComponent(state.url));
};

export const publicGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.authState().isAuthenticated) {
    // Redirect to dashboard if already authenticated
    return router.parseUrl('/dashboard');
  }

  return true;
};
