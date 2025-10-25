import { Component, inject, Input } from '@angular/core';

import { type Task } from './task.model';
import { TasksSevice } from '../tasks.service';

@Component({
  selector: 'app-task1',
  standalone: false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class Task1Component {
  @Input({ required: true }) task!: Task;

  private tasksService = inject(TasksSevice);

  onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
}
