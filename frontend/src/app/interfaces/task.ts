export interface Task {
    _id: string; 
    text: string;
    completed: boolean;
    user: string;
    createdAt: string;
    updatedAt: string;
    dueDate?: string;
}