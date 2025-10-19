// grello/frontend/src/app/services/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode'; // Importação da biblioteca

// Interface para a resposta do login/cadastro
interface AuthResponse {
  token: string;
  username: string; // Opcional, se o back-end retorna
  // Outros dados do usuário, se houver
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient, private router: Router) { }

  // Função auxiliar para armazenar o token
  private setAuthData(response: AuthResponse): void {
      // Armazena o token recebido
      localStorage.setItem('userToken', response.token);
  }

  // ==========================================================
  // 1. REGISTRO
  // ==========================================================
  register(userData: any): Observable<AuthResponse> {
    const url = `${this.apiUrl}/register`;
    return new Observable(observer => {
        this.http.post<AuthResponse>(url, userData).subscribe({
            next: (res) => {
                this.setAuthData(res);
                observer.next(res);
                observer.complete();
            },
            error: (err) => observer.error(err)
        });
    });
  }
  
  // ==========================================================
  // 2. LOGIN
  // ==========================================================
  login(credentials: any): Observable<AuthResponse> {
    const url = `${this.apiUrl}/login`;
    return new Observable(observer => {
        this.http.post<AuthResponse>(url, credentials).subscribe({
            next: (res) => {
                this.setAuthData(res);
                observer.next(res);
                observer.complete();
            },
            error: (err) => observer.error(err)
        });
    });
  }

  // ==========================================================
  // 3. OBTÉM USUÁRIO (Decodifica o token)
  // ==========================================================
  getCurrentUser(): { _id: string, username: string, email: string } | null {
    const token = localStorage.getItem('userToken');
    if (token) {
        try {
            // Decodifica o payload do JWT para obter os dados
            const decoded: any = jwtDecode(token);
            
            // O payload do nosso back-end contém 'id', 'username' e 'email' (se incluídos no token)
            // Se o seu token só tem 'id', o username será um placeholder.
            console.log("USUARIO", decoded)
            return { 
                _id: decoded.id, 
                username: decoded.username || 'Usuário Grello', 
                email: decoded.email || '' 
            };
            
        } catch (Error) {
            console.error('Falha ao decodificar token:', Error);
            return null; 
        }
    }
    return null;
  }
  
  // ==========================================================
  // 4. LOGOUT
  // ==========================================================
  logout(): void {
    localStorage.removeItem('userToken');
    // Redireciona para o login após o logout
    this.router.navigate(['/login']);
  }
  
  // 5. Verifica se está logado
  isLoggedIn(): boolean {
    return !!localStorage.getItem('userToken');
  }
}