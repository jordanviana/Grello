// grello/frontend/src/app/guards/public.guard.ts

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const publicGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService); // Injeta o serviço

  // Se o usuário já estiver logado (tem token válido), 
  // redireciona para a página principal (/tasks)
  if (authService.isLoggedIn()) {
    router.navigate(['/tasks']);
    return false; // Bloqueia o acesso a login/register
  } 
  
  // Caso contrário (não logado), permite o acesso
  return true;
};