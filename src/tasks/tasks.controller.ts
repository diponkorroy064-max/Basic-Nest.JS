import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { FilterTaskQueryDto } from './dto/filter-task-query.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Controller('tasks')
export class TasksController {
      constructor(private readonly tasksService: TasksService) { }

      @Get()
      findAll(@Query() filters: FilterTaskQueryDto) {
            return this.tasksService.findAll(filters);
      }

      @Get(':id')
      findOne(@Param('id', ParseIntPipe) id: string) {
            return this.tasksService.findOne(id);
      }

      @Post()
      create(@Body() createTaskDto: CreateTaskDto) {
            return this.tasksService.create(createTaskDto);
      }

      @Delete(':id')
      remove(@Param('id', ParseIntPipe) id: string) {
            return this.tasksService.remove(id);
      }

      @Patch(':id')
      update(@Param('id', ParseIntPipe) id: string, @Body() updateTaskDto: UpdateTaskDto) {
            return this.tasksService.update(id, updateTaskDto);
      }
}

