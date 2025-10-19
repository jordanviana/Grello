
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth-service';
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

    this.authService.register(this.formData).subscribe({
      next: (res) => {
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Erro no registro. Tente novamente.';
        this.loading = false;
      }
    });
  }
}