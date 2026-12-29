import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CreateTodoItemDto } from './dtos/create-todo_item';
import { UpdateTodoItemDto } from './dtos/update-todo_item';
import { TodoItem } from './todo_item.entity';
import { TodoItemsService } from './todo_items.service';

@Controller('api/todolists/:todoListId/items')
export class TodoItemsController {
  constructor(private todoItemsService: TodoItemsService) {}

  @Get()
  index(
    @Param('todoListId', ParseIntPipe) todoListId: number,
  ): Promise<TodoItem[]> {
    return this.todoItemsService.all(todoListId);
  }

  @Get('/:itemId')
  show(
    @Param('todoListId', ParseIntPipe) todoListId: number,
    @Param('itemId', ParseIntPipe) itemId: number,
  ): Promise<TodoItem> {
    return this.todoItemsService.get(todoListId, itemId);
  }

  @Post()
  create(
    @Param('todoListId', ParseIntPipe) todoListId: number,
    @Body() dto: CreateTodoItemDto,
  ): Promise<TodoItem> {
    return this.todoItemsService.create(todoListId, dto);
  }

  @Put('/:itemId')
  update(
    @Param('todoListId', ParseIntPipe) todoListId: number,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body() dto: UpdateTodoItemDto,
  ): Promise<TodoItem> {
    return this.todoItemsService.update(todoListId, itemId, dto);
  }

  @Delete('/:itemId')
  delete(
    @Param('todoListId', ParseIntPipe) todoListId: number,
    @Param('itemId', ParseIntPipe) itemId: number,
  ): Promise<void> {
    return this.todoItemsService.delete(todoListId, itemId);
  }
}