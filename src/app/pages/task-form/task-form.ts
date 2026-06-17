import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  constructor(private router: Router, private taskService: TaskService) { }

  returnToMainPage() {
    this.router.navigate(['/dashboard']);
  }
  title = '';
  description = '';
  priority = '';
  deadline = '';
  termin = '';

  saveTask() {

    if (
      !this.title.trim() ||
      !this.priority ||
      !this.deadline ||
      !this.termin
    ) {
      alert('Bitte alle Pflichtfelder ausfüllen!');
      return;
    }
    const currentDate = new Date()
    const deadlineDate = new Date(this.deadline)
    const terminDayDate = new Date(this.termin)
    if ((currentDate > deadlineDate) || (terminDayDate < deadlineDate)) {
      alert('Bitte geben Sie das richtige Datum für einen Deadline oder für einen Termin ein!');
      return;
    }

    const task = {
      Title: this.title,
      description: this.description,
      priority: this.priority,
      deadline: new Date(this.deadline).toISOString(),
      status: 'Offen',
      terminDay: this.termin,
    };

    console.log("TASK =", task);
    console.log("JSON =", JSON.stringify(task, null, 2));

    this.taskService.createTask(task)
      .subscribe({
        next: response => {
          console.log(response);
          this.router.navigate(['/dashboard']);
        },
        error: error => {
          console.log('Status:', error.status);
          console.log('Body:', error.error);
        }
      });
  }

}

