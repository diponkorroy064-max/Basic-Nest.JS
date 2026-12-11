import { Injectable } from '@nestjs/common';
import { Task } from './task.interface.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { FilterTaskQueryDto } from './dto/filter-task-query.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
      private readonly tasks: Task[] = [
            {
                  id: 1,
                  title: 'Task 1',
                  description: 'This is task 1',
                  isCompleted: true,
                  createdAt: new Date()
            },
            {
                  id: 2,
                  title: 'Task 2',
                  description: 'This is task 2',
                  isCompleted: false,
                  createdAt: new Date()
            },
            {
                  id: 3,
                  title: 'Task 3',
                  description: 'This is task 3',
                  isCompleted: false,
                  createdAt: new Date()
            },
            {
                  id: 4,
                  title: 'Task 4',
                  description: 'This is task 4',
                  isCompleted: false,
                  createdAt: new Date()
            },
            {
                  id: 5,
                  title: 'Task 5',
                  description: 'This is task 5',
                  isCompleted: true,
                  createdAt: new Date()
            }
      ]

      findAll(filters: FilterTaskQueryDto) {
            const { isCompleted, title } = filters;
            const tasks = this.tasks;

            console.log('isCompleted:', isCompleted);
            console.log('title:', title);

            if (isCompleted === true) {
                  return tasks.filter((task: Task) => task.isCompleted === true);
            }

            if (isCompleted === false) {
                  return tasks.filter((task: Task) => task.isCompleted === false);
            }

            if (title) {
                  return tasks.filter((task: Task) => task.title.toLowerCase().includes(title.toLowerCase()));
            }
            return this.tasks;
      }

      findOne(id: string) {
            const task = this.tasks.find((task: Task) => task.id === parseInt(id));
            if (!task) {
                  throw new Error('Task not found');
            }
            return task;
      }

      create(createTaskDto: CreateTaskDto) {
            const newTask = {
                  id: this.tasks.length + 1,
                  createdAt: new Date(),
                  ...createTaskDto
            };
            this.tasks.push(newTask);
            return newTask;
      }

      remove(id: string) {
            const taskIndex = this.tasks.findIndex((task: Task) => task.id === parseInt(id));
            if (taskIndex === -1) {
                  throw new Error('Task not found');
            }
            return this.tasks.splice(taskIndex, 1)[0];
      }

      update(id: string, updateTaskDto: UpdateTaskDto) {
            const task = this.findOne(id);

            if (!task) {
                  throw new Error('Task not found');
            }

            Object.assign(task, updateTaskDto);
            return task;
      }

}
