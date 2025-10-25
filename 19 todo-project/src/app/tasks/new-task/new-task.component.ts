import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksComponent } from '../tasks.component';
import { NewTask } from './new-task.model';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTask>()

  private tasksService = inject(TasksComponent)

  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  enteredPriority = '';
  enteredStatus = '';

  onCancel() {
    // this.close.emit();
    console.log("close")
  }

  onSubmit() {
    this.tasksService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDate,
      priority: this.enteredPriority,
      status: this.enteredStatus
    })
    this.close.emit()
  }
}
