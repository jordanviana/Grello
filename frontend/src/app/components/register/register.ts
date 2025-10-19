// grello/frontend/src/app/components/register/register.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para [(ngModel)]
import { Router, RouterLink } from '@angular/router'; // Para navegação
import { AuthService } from '../../services/auth-service'; // Importação corrigida
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgbModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  formData = {
    username: '',
    email: '',
    password: '',
    password2: ''
  };
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService, 
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.formData.password !== this.formData.password2) {
      this.errorMessage = 'As senhas não coincidem.';
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';

    // Chamada ao serviço de autenticação
    this.authService.register(this.formData).subscribe({
      next: (res) => {
        // Sucesso: Redireciona para o painel de tarefas
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        // Erro: Exibe a mensagem do Back-end
        this.errorMessage = err.error.message || 'Erro no registro. Tente novamente.';
        this.loading = false;
      }
    });
  }
}