import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    private apiUrl = 'http://localhost:5178/api/tasks';

    constructor(private http: HttpClient) { }

    createTask(task: any) {
        return this.http.post(this.apiUrl, task);
    }

    getTasks() {
        console.log("gngng")
        return this.http.get<any[]>(this.apiUrl);
    }

}

