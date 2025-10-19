// grello/frontend/src/app/guards/public.guard.ts

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const publicGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService); 

  if (authService.isLoggedIn()) {
    router.navigate(['/tasks']);
    return false; 
  } 
  

  return true;
};