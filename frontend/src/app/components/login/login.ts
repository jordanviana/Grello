// grello/frontend/src/app/components/login/login.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para [(ngModel)]
import { Router, RouterLink } from '@angular/router'; // Para navegação
import { AuthService } from '../../services/auth-service'; // Importação corrigida
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgbModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  credentials = {
    email: '',
    password: ''
  };
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.loading = true;
    this.errorMessage = '';

    // Chamada ao serviço de autenticação
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        // Sucesso: Redireciona para o painel de tarefas
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        // Erro: Exibe a mensagem do Back-end
        this.errorMessage = err.error.message || 'Credenciais inválidas. Tente novamente.';
        this.loading = false;
      }
    });
  }
}