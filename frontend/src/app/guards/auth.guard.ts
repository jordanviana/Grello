// grello/frontend/src/app/guards/auth.guard.ts

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

// Note que a função é exportada como 'authGuard'
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  const token = localStorage.getItem('userToken');

  if (token) {
    // Usuário logado
    return true;
  } else {
    // Não logado, redireciona para a tela de login
    router.navigate(['/login']);
    return false;
  }
};