export interface Task {
    _id: string; // ID gerado pelo MongoDB
    text: string;
    completed: boolean;
    user: string; // ID do usuário proprietário
    createdAt: string;
    updatedAt: string;
    dueDate?: string; // Opcional
}