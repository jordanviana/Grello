

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode'; 


interface AuthResponse {
  token: string;
  username: string; 
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient, private router: Router) { }

  private setAuthData(response: AuthResponse) {
      localStorage.setItem('userToken', response.token);
  }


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
        
            const decoded: any = jwtDecode(token);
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
  

  logout(): void {
    localStorage.removeItem('userToken');
    this.router.navigate(['/login']);
  }
  

  isLoggedIn(): boolean {
    return !!localStorage.getItem('userToken');
  }
}