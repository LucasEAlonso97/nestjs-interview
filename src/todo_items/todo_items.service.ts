import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoListsService } from '../todo_lists/todo_lists.service';
import { CreateTodoItemDto } from './dtos/create-todo_item';
import { UpdateTodoItemDto } from './dtos/update-todo_item';
import { TodoItem } from './todo_item.entity';

@Injectable()
export class TodoItemsService {
  constructor(
    @InjectRepository(TodoItem)
    private readonly todoItemRepository: Repository<TodoItem>,
    private readonly todoListsService: TodoListsService,
  ) {}

  async all(todoListId: number): Promise<TodoItem[]> {
    await this.checkTodoListExists(todoListId);
    return await this.todoItemRepository.findBy({ todoListId });
  }

  async get(todoListId: number, id: number): Promise<TodoItem> {
    const todoItem = await this.todoItemRepository.findOneBy({
      id,
      todoListId,
    });
    if (!todoItem) {
      throw new NotFoundException('Todo item not found');
    }
    return todoItem;
  }

  async create(todoListId: number, dto: CreateTodoItemDto): Promise<TodoItem> {
    await this.checkTodoListExists(todoListId);
    const todoItem = this.todoItemRepository.create({
      title: dto.title,
      description: dto.description,
      todoListId,
    });
    return await this.todoItemRepository.save(todoItem);
  }

  async update(
    todoListId: number,
    id: number,
    dto: UpdateTodoItemDto,
  ): Promise<TodoItem> {
    const todoItem = await this.get(todoListId, id);
    todoItem.title = dto.title;
    todoItem.description = dto.description;
    todoItem.completed = dto.completed;
    return await this.todoItemRepository.save(todoItem);
  }

  async delete(todoListId: number, id: number): Promise<void> {
    await this.get(todoListId, id);
    await this.todoItemRepository.delete(id);
  }

  private async checkTodoListExists(todoListId: number): Promise<void> {
    const todoList = await this.todoListsService.get(todoListId);
    if (!todoList) {
      throw new NotFoundException('Todo list not found');
    }
  }
}