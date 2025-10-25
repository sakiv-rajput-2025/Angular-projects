import { Component, inject, Input } from '@angular/core';
import { type Task } from './task.model';
import { TasksComponent } from '../tasks.component';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  @Input({ required: true }) task!: Task;

  private tasksService = inject(TasksComponent)

  onCompleteTask() {
    this.tasksService.removeTask(this.task.id)
  }

  onEditTask() {
    confirm("Edit Task")
  }
}
