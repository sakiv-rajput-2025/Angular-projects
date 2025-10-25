import { Component } from '@angular/core';
import { NewTaskComponent } from './new-task/new-task.component';
import { NewTask } from './new-task/new-task.model';
import { TaskComponent } from './task/task.component';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-tasks',
  imports: [NewTaskComponent, TaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  isAddingTask = false;
  tasks = [
    {
      id: 'task-001',
      title: 'Write project proposal',
      summary:
        'Draft the initial proposal document for the Q3 marketing campaign.',
      dueDate: '2025-06-10',
      priority: 'high',
      status: 'in-progress',
    },
    {
      id: 'task-002',
      title: 'Team meeting',
      summary:
        'Weekly sync-up with the team to review progress and next steps.',
      dueDate: '2025-06-03',
      priority: 'medium',
      status: 'not-started',
    },
    {
      id: 'task-003',
      title: 'Client feedback review',
      summary:
        'Go through the latest feedback from client and prepare a response.',
      dueDate: '2025-06-05',
      priority: 'low',
      status: 'not-started',
    },
    {
      id: 'task-004',
      title: 'Finalize budget',
      summary:
        'Update the financial spreadsheet with current expenses and forecasts.',
      dueDate: '2025-06-08',
      priority: 'high',
      status: 'in-progress',
    },
    {
      id: 'task-005',
      title: 'Deploy new feature',
      summary:
        "Push the 'dark mode' feature to production after final testing.",
      dueDate: '2025-06-15',
      priority: 'medium',
      status: 'completed',
    },
  ];

  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }

  addTask(taskData: NewTask) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      status: taskData.status,
    });
    this.isAddingTask = false;
  }

    removeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
}
