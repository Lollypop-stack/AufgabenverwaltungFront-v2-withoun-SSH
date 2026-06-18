import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../models/task-item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReplacePipe } from '../../pipes/replace.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReplacePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  tasks: TaskItem[] = [];
  filteredTasks: TaskItem[] = [];

  searchQuery = '';
  sortBy = 'deadline';
  filterCategory = '';
  filterStatus = '';

  categories = [
    { value: 'Arbeit', color: '#2563eb' },
    { value: 'Privat', color: '#16a34a' },
    { value: 'Dringend', color: '#dc2626' },
  ];

  // БАГ #3 ИСПРАВЛЕН: добавлен 'Überfällig' чтобы фильтр в шаблоне работал
  statuses = ['Offen', 'Erledigt', 'Überfällig'];

  loadingStatus = new Set<number>();

  // БАГ #1 ИСПРАВЛЕН: добавлен ChangeDetectorRef
  constructor(
    private router: Router,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: tasks => {
        this.tasks = tasks;
        this.applyFilters();
        // БАГ #1 ИСПРАВЛЕН: принудительно запускаем change detection
        // после async-ответа, чтобы таблица отобразилась сразу
        this.cdr.detectChanges();
      },
      error: e => console.error(e)
    });
  }

  applyFilters() {
    let result = [...this.tasks];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        // БАГ #2 ИСПРАВЛЕН: description может быть null/undefined — добавлена защита
        (t.description ?? '').toLowerCase().includes(q)
      );
    }

    if (this.filterCategory) {
      result = result.filter(t => t.category === this.filterCategory);
    }

    if (this.filterStatus) {
      result = result.filter(task => {
        if (this.filterStatus === 'Überfällig') {
          return this.isOverdue(task);
        }
        return task.status === this.filterStatus;
      });
    }

    result.sort((a, b) => {
      if (this.sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      } else if (this.sortBy === 'priority') {
        const order: Record<string, number> = { 'Hoch': 0, 'Mittel': 1, 'Niedrig': 2 };
        return (order[a.priority] ?? 3) - (order[b.priority] ?? 3);
      }
      return 0;
    });

    this.filteredTasks = result;
  }

  goToCalendar() {
    this.router.navigate(['/calendar']);
  }

  isOverdue(task: TaskItem): boolean {
    return task.status !== 'Erledigt' && new Date(task.deadline) < new Date();
  }

  getCategoryColor(category: string): string {
    return this.categories.find(c => c.value === category)?.color ?? '#64748b';
  }

  goToForm() {
    this.router.navigate(['/task-form']);
  }

  editTask(task: TaskItem) {
    this.router.navigate(['/task-form', task.id]);
  }

  changeStatus(task: TaskItem) {
    if (!task.id || this.loadingStatus.has(task.id)) return;

    this.loadingStatus = new Set(this.loadingStatus).add(task.id);

    // Цикл только между 'Offen' и 'Erledigt' (не включая 'Überfällig' — это вычисляемый статус)
    const toggleStatuses = ['Offen', 'Erledigt'];
    const index = toggleStatuses.indexOf(task.status);
    const newStatus = toggleStatuses[(index + 1) % toggleStatuses.length];

    this.taskService.changeStatus(task.id, newStatus).subscribe({
      next: () => {
        task.status = newStatus;
        this.applyFilters();
        window.location.reload();
      },
      error: err => {
        console.error(err);
        const next = new Set(this.loadingStatus);
        next.delete(task.id!);
        this.loadingStatus = next;
      },
      complete: () => {
        const next = new Set(this.loadingStatus);
        next.delete(task.id!);
        this.loadingStatus = next;
      }
    });
  }

  deleteTask(task: TaskItem) {
    if (!confirm(`Aufgabe "${task.title}" wirklich löschen?`)) return;

    this.taskService.deleteTask(task.id!).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== task.id);
        this.applyFilters();
        window.location.reload();
      },
      error: e => console.error(e)
    });
  }

  logout() {
    this.router.navigate(['/login']);
  }
}