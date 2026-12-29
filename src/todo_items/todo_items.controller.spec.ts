import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TodoList } from '../todo_lists/todo_list.entity';
import { TodoListsService } from '../todo_lists/todo_lists.service';
import { TodoItem } from './todo_item.entity';
import { TodoItemsController } from './todo_items.controller';
import { TodoItemsService } from './todo_items.service';

describe('TodoItemsController', () => {
  let todoItemsController: TodoItemsController;
  let todoItemRepositoryMock: jest.Mocked<Record<string, jest.Mock>>;
  let todoListRepositoryMock: jest.Mocked<Record<string, jest.Mock>>;

  const todoList = { id: 1, name: 'Shopping List' };
  const todoItem = {
    id: 1,
    title: 'Milk',
    description: 'Skimmed',
    completed: false,
    todoListId: 1,
  };

  beforeEach(async () => {
    todoItemRepositoryMock = {
      findBy: jest.fn(),
      findOneBy: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
      create: jest.fn(),
    };
    todoListRepositoryMock = { findOneBy: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoItemsController],
      providers: [
        TodoItemsService,
        TodoListsService,
        {
          provide: getRepositoryToken(TodoItem),
          useValue: todoItemRepositoryMock,
        },
        {
          provide: getRepositoryToken(TodoList),
          useValue: todoListRepositoryMock,
        },
      ],
    }).compile();

    todoItemsController = module.get<TodoItemsController>(TodoItemsController);
  });

  describe('index', () => {
    it('should return the items of a list', async () => {
      todoListRepositoryMock.findOneBy.mockResolvedValue(todoList);
      todoItemRepositoryMock.findBy.mockResolvedValue([todoItem]);

      const result = await todoItemsController.index(1);

      expect(result).toEqual([todoItem]);
      expect(todoItemRepositoryMock.findBy).toHaveBeenCalledWith({
        todoListId: 1,
      });
    });

    it('should throw 404 if the list does not exist', async () => {
      todoListRepositoryMock.findOneBy.mockResolvedValue(null);

      await expect(todoItemsController.index(99)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('show', () => {
    it('should return an item of the list', async () => {
      todoItemRepositoryMock.findOneBy.mockResolvedValue(todoItem);

      const result = await todoItemsController.show(1, 1);

      expect(result).toEqual(todoItem);
      expect(todoItemRepositoryMock.findOneBy).toHaveBeenCalledWith({
        id: 1,
        todoListId: 1,
      });
    });

    it('should throw 404 if the item is not in the list', async () => {
      todoItemRepositoryMock.findOneBy.mockResolvedValue(null);

      await expect(todoItemsController.show(2, 1)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create an item in the list', async () => {
      const dto = { title: 'Milk', description: 'Skimmed' };
      todoListRepositoryMock.findOneBy.mockResolvedValue(todoList);
      todoItemRepositoryMock.create.mockReturnValue(todoItem);
      todoItemRepositoryMock.save.mockResolvedValue(todoItem);

      const result = await todoItemsController.create(1, dto);

      expect(result).toEqual(todoItem);
      expect(todoItemRepositoryMock.create).toHaveBeenCalledWith({
        ...dto,
        todoListId: 1,
      });
    });

    it('should throw 404 if the list does not exist', async () => {
      todoListRepositoryMock.findOneBy.mockResolvedValue(null);

      await expect(
        todoItemsController.create(99, { title: 'Milk', description: '' }),
      ).rejects.toThrow(NotFoundException);
      expect(todoItemRepositoryMock.save).not.toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should update an item', async () => {
      const dto = { title: 'Bread', description: 'White', completed: true };
      todoItemRepositoryMock.findOneBy.mockResolvedValue({ ...todoItem });

      await todoItemsController.update(1, 1, dto);

      expect(todoItemRepositoryMock.save).toHaveBeenCalledWith({
        ...todoItem,
        ...dto,
      });
    });
  });

  describe('delete', () => {
    it('should delete an item', async () => {
      todoItemRepositoryMock.findOneBy.mockResolvedValue(todoItem);

      await todoItemsController.delete(1, 1);

      expect(todoItemRepositoryMock.delete).toHaveBeenCalledWith(1);
    });
  });
});