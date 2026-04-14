import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard = (roles: string[]): CanActivateFn => {

  return () => {

    const auth = inject(AuthService);

    const router = inject(Router);

    const userRole = auth.roleSignal();

    // Admin has access to everything 🔥

    if (userRole === 'Admin') return true;

    if (roles.includes(userRole!)) return true;

    router.navigateByUrl('/dashboard');

    return false;

  };

};
 