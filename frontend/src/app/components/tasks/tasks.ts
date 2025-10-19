// grello/frontend/src/app/components/tasks/tasks.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para *ngIf, *ngFor
import { FormsModule } from '@angular/forms'; // Para [(ngModel)]
import { Router } from '@angular/router';

// IMPORTAÇÕES CORRIGIDAS PARA O NOME DO SEU ARQUIVO
import { TaskService } from '../../services/task-service'; // <-- Corrigido para 'tasks'
import { Task } from '../../interfaces/task';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  // Módulos que o template precisa:
  imports: [CommonModule, FormsModule, NgbModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit { // <-- Nome da Classe gerado pelo seu CLI

  tasks: Task[] = [];
  newTaskText: string = '';
  loading: boolean = true;
  username: string = '';
  newDueDate: string | null = null;
  filterStatus: 'all' | 'pending' | 'completed' = 'pending'
  filteredTasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.username = user.username;
    }

    this.getTasks();
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    // Converte a string para objeto Date e formata para o padrão local
    return new Date(dateStr).toLocaleDateString('pt-BR');
  }

  // Função para aplicar a classe de cor Bootstrap com base no status da data
  getDueDateClass(task: Task): string {
    if (task.completed) {
      return 'bg-secondary text-white'; // Completa: Cinza
    }

    if (!task.dueDate) {
      return 'bg-info text-dark'; // Sem data: Azul claro
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Zera a hora para comparação
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    // Data no passado (Atrasada)
    if (dueDate.getTime() < today.getTime()) {
      return 'bg-danger text-white'; // Atrasada: Vermelho
    }
    // Data no futuro
    else {
      return 'bg-primary text-white'; // No prazo: Azul escuro
    }
  }

  changeFilter(status: 'all' | 'pending' | 'completed'): void {
    this.filterStatus = status;
    this.applyFilter();
  }


  applyFilter(): void {
    if (this.filterStatus === 'all') {
      this.filteredTasks = this.tasks;
    } else if (this.filterStatus === 'pending') {
      this.filteredTasks = this.tasks.filter(t => !t.completed);
    } else if (this.filterStatus === 'completed') {
      this.filteredTasks = this.tasks.filter(t => t.completed);
    }
  }

  getTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
        this.applyFilter();
      },
      error: (err) => {
        console.error('Erro ao buscar tarefas:', err);
        this.loading = false;
        if (err.status === 401) {
          // Redireciona para o login se o token for inválido
          this.router.navigate(['/login']);
        }
      }
    });
  }

  addTask(): void {
    if (this.newTaskText.trim()) {
      const payload = {
        text: this.newTaskText,
        dueDate: this.newDueDate
      };

      this.taskService.createTask(payload).subscribe({
        next: (task) => {
          this.tasks.unshift(task);
          this.newTaskText = '';
          this.newDueDate = null; // Limpa a data após adicionar
          this.applyFilter();
        },
        error: (err) => console.error('Erro ao adicionar tarefa:', err)
      });
    }
  }

  toggleCompleted(task: Task): void {
    task.completed = !task.completed;
    this.taskService.updateTask(task).subscribe({
      next: () => {
        this.applyFilter();
      },
      error: (err) => {
        console.error('Erro ao atualizar tarefa:', err);
        task.completed = !task.completed; // Reverte
      }
    });
  }

  deleteTask(id: string): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t._id !== id);
        this.applyFilter();
      },
      error: (err) => console.error('Erro ao deletar tarefa:', err)
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}