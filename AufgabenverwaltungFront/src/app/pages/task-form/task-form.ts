import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnInit {

  isEditMode = false;
  taskId?: number;

  title = '';
  description = '';
  priority = 'Mittel';
  status = 'Offen';
  deadline = '';
  termin = '';
  category = 'Arbeit';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.taskId = +id;
      this.taskService.getTask(this.taskId).subscribe({
        next: task => {
          this.title = task.title;
          this.description = task.description;
          this.priority = task.priority;
          this.status = task.status;
          this.category = task.category;
          const d = new Date(task.deadline);
          const offset = d.getTimezoneOffset() * 60000;
          this.deadline = new Date(d.getTime() - offset).toISOString().slice(0, 16);
          this.termin = task.terminDay;
          this.cdr.detectChanges();
        },
        error: e => console.error(e)
      });
    }
  }

  returnToMainPage() {
    this.router.navigate(['/dashboard']);
  }

  saveTask() {
    if (!this.title.trim() || !this.priority || !this.deadline || !this.termin) {
      alert('Bitte alle Pflichtfelder ausfüllen!');
      return;
    }

    const deadlineDate = new Date(this.deadline);
    const terminDate = new Date(this.termin);

    if (deadlineDate <= new Date()) {
      alert('Die Deadline muss in der Zukunft liegen!');
      return;
    }

    if (terminDate < deadlineDate) {
      alert('Der Termin darf nicht vor der Deadline liegen!');
      return;
    }

    const toLocalISO = (date: Date): string => {
      const offset = date.getTimezoneOffset() * 60000;
      return new Date(date.getTime() - offset).toISOString().slice(0, 19);
    };

    const task = {
      title: this.title,
      description: this.description,
      priority: this.priority,
      deadline: toLocalISO(deadlineDate),
      status: this.status,
      terminDay: this.termin,
      category: this.category,
    };

    if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, task).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: e => {
          console.error(e);
          alert('Fehler beim Aktualisieren.');
        }
      });
    } else {
      this.taskService.createTask(task).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: e => {
          console.error(e);
          alert('Fehler beim Speichern. API-Verbindung prüfen.');
        }
      });
    }
  }
}