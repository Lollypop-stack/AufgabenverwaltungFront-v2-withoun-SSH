import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskItem } from '../pages/models/task-item';

@Injectable({ providedIn: 'root' })
export class TaskService {

    private apiUrl = 'http://localhost:5178/api/tasks';

    constructor(private http: HttpClient) { }

    getTasks() {
        return this.http.get<TaskItem[]>(this.apiUrl);
    }

    getTask(id: number) {
        return this.http.get<TaskItem>(`${this.apiUrl}/${id}`);
    }

    createTask(task: TaskItem) {
        return this.http.post<TaskItem>(this.apiUrl, task);
    }

    updateTask(id: number, task: TaskItem) {
        return this.http.put<TaskItem>(`${this.apiUrl}/${id}`, task);
    }

    deleteTask(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }

    changeStatus(id: number, status: string) {
        return this.http.patch(`${this.apiUrl}/${id}/status`, { status });
    }
}
