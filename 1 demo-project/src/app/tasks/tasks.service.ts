import { Injectable } from '@angular/core';
import { type NewTask } from './new-task/new-task.model';

@Injectable({ providedIn: 'root' })
export class TasksSevice {
  private tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary:
        'Learn all the basics and advanced features of angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build Portfolio Website',
      summary:
        'Create a personal portfolio using Angular showcasing projects, skills, and experience.',
      dueDate: '2025-11-15',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Learn RxJS',
      summary:
        'Understand reactive programming and master RxJS operators for handling asynchronous tasks in Angular.',
      dueDate: '2025-10-10',
    },
    {
      id: 't5',
      userId: 'u4',
      title: 'Set Up CI/CD Pipeline',
      summary:
        'Configure a continuous integration and deployment pipeline for Angular applications using GitHub Actions.',
      dueDate: '2025-08-30',
    },
    {
      id: 't4',
      userId: 'u2',
      title: 'Explore Angular Material',
      summary:
        'Integrate Angular Material UI components into an existing project for enhanced design and responsiveness.',
      dueDate: '2025-09-20',
    },
    {
      id: 't6',
      userId: 'u5',
      title: 'Write Unit Tests',
      summary:
        'Implement unit tests using Jasmine and Karma to ensure code reliability and maintainability.',
      dueDate: '2025-10-05',
    },
    {
      id: 't7',
      userId: 'u6',
      title: 'Learn NgRx State Management',
      summary:
        'Understand the NgRx library and apply Redux-style state management to complex Angular applications.',
      dueDate: '2025-11-01',
    },
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks')

    if(tasks){
      this.tasks = JSON.parse(tasks)
    }
  }

  getUsertasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskData: NewTask, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
    });
    this.saveTasks()
  }

  removeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks()
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks))
  }
}
