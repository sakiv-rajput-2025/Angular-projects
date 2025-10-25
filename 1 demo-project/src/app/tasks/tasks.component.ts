import { Component, Input } from '@angular/core';
import { Task1Component } from './task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import { TasksSevice } from './tasks.service';


@Component({
  selector: 'app-task',
  imports: [Task1Component, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TaskComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  isAddingTask = false;
 
  constructor(private tasksService : TasksSevice) {}

  get selectedUserTasks() {
    return this.tasksService.getUsertasks(this.userId);
  }
  
  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }
}
