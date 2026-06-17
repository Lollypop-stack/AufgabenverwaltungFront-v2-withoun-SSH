import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskItem } from '../pages/models/task-item';

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    private apiUrl = 'http://localhost:5178/api/tasks';

    constructor(private http: HttpClient) { }

    createTask(task: TaskItem) {
        return this.http.post<TaskItem>(this.apiUrl, task);
    }

    getTasks() {
        return this.http.get<TaskItem[]>(this.apiUrl);
    }

}

