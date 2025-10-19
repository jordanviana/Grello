// grello/frontend/src/app/services/tasks.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../interfaces/task'; // Importa a interface

@Injectable({
  providedIn: 'root'
})
export class TaskService { // <-- Nome da classe de serviço
  private apiUrl = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) { }

  // Função auxiliar para incluir o JWT no cabeçalho (Bearer Token)
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('userToken');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    });
  }

  // Obter Todas as Tarefas
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // Criar Nova Tarefa
 createTask(taskData: { text: string, dueDate: string | null }): Observable<Task> {
    // taskData já é o payload: { text: '...', dueDate: '...' }
    return this.http.post<Task>(this.apiUrl, taskData, { headers: this.getAuthHeaders() });
}

  // Atualizar Tarefa (Usado para marcar como completa/incompleta)
  updateTask(task: Task): Observable<Task> {
    const url = `${this.apiUrl}/${task._id}`;
    return this.http.put<Task>(url, task, { headers: this.getAuthHeaders() });
  }

  // Deletar Tarefa
  deleteTask(id: string): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url, { headers: this.getAuthHeaders() });
  }
}