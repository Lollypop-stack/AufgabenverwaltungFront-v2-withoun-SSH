import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  standalone: true,
})

export class Dashboard implements OnInit {
  constructor(
    private router: Router,
    private taskService: TaskService
  ) { }

  trackById(index: number, task: any): number {
    return task.id;
  }
  goToForm() {
    this.router.navigate(['/task-form']);
  }

  tasks: any[] = [];

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: tasks => this.tasks = tasks,
      error: err => console.error(err)
    });
  }


}
