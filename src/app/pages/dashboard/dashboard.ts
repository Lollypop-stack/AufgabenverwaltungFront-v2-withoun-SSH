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
  ) {
    console.log("Dashboard created", this);
  }

  goToForm() {
    this.router.navigate(['/task-form']);
  }

  tasks: any[] = []

  loadTasks() {

  }

  ngOnInit() {
    console.log("ngOnInit", this);

    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;

      console.log("TS length:", this.tasks.length);

      setTimeout(() => {
        console.log("Через секунду:", this.tasks.length);
      }, 1000);
    });
  }
  showCount() {
    alert(this.tasks.length);
  }


}
