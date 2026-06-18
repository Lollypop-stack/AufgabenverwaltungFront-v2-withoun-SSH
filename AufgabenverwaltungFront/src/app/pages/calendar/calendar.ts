import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../models/task-item';

interface CalendarDay {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    tasks: TaskItem[];
}

@Component({
    selector: 'app-calendar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './calendar.html',
    styleUrl: './calendar.css'
})
export class Calendar implements OnInit {

    currentDate = new Date();
    weeks: CalendarDay[][] = [];
    tasks: TaskItem[] = [];

    tooltip: { task: TaskItem; x: number; y: number } | null = null;

    weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

    constructor(
        private router: Router,
        private taskService: TaskService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.taskService.getTasks().subscribe({
            next: tasks => {
                this.tasks = tasks;
                this.buildCalendar();
                this.cdr.detectChanges();
            },
            error: e => console.error(e)
        });
    }

    buildCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // Начинаем с понедельника
        let startOffset = firstDay.getDay() - 1;
        if (startOffset < 0) startOffset = 6;

        const start = new Date(firstDay);
        start.setDate(start.getDate() - startOffset);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        this.weeks = [];
        let current = new Date(start);

        for (let w = 0; w < 6; w++) {
            const week: CalendarDay[] = [];
            for (let d = 0; d < 7; d++) {
                const dayDate = new Date(current);
                dayDate.setHours(0, 0, 0, 0);

                const dayTasks = this.tasks.filter(task => {
                    const termin = new Date(task.terminDay);
                    termin.setHours(0, 0, 0, 0);
                    return termin.getTime() === dayDate.getTime();
                });

                week.push({
                    date: new Date(current),
                    isCurrentMonth: current.getMonth() === month,
                    isToday: current.getTime() === today.getTime(),
                    tasks: dayTasks
                });

                current.setDate(current.getDate() + 1);
            }
            this.weeks.push(week);

            // Не рисуем лишнюю пустую неделю
            if (current.getMonth() !== month && current.getDate() > 1) break;
        }
    }

    prevMonth() {
        this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
        this.buildCalendar();
    }

    nextMonth() {
        this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
        this.buildCalendar();
    }

    get monthLabel(): string {
        return this.currentDate.toLocaleString('de-DE', { month: 'long', year: 'numeric' });
    }

    getPriorityColor(priority: string): string {
        const map: Record<string, string> = {
            'Hoch': '#fca5a5',
            'Mittel': '#fcd34d',
            'Niedrig': '#86efac'
        };
        return map[priority] ?? '#cbd5e1';
    }

    getPriorityTextColor(priority: string): string {
        const map: Record<string, string> = {
            'Hoch': '#991b1b',
            'Mittel': '#92400e',
            'Niedrig': '#166534'
        };
        return map[priority] ?? '#334155';
    }

    showTooltip(event: MouseEvent, task: TaskItem) {
        this.tooltip = { task, x: (event as MouseEvent).clientX, y: (event as MouseEvent).clientY };
    }

    hideTooltip() {
        this.tooltip = null;
    }

    logout() {
        this.router.navigate(['/login']);
    }

    goToDashboard() {
        this.router.navigate(['/dashboard']);
    }
}