import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoListsModule } from '../todo_lists/todo_lists.module';
import { TodoItem } from './todo_item.entity';
import { TodoItemsController } from './todo_items.controller';
import { TodoItemsService } from './todo_items.service';

@Module({
  imports: [TypeOrmModule.forFeature([TodoItem]), TodoListsModule],
  controllers: [TodoItemsController],
  providers: [TodoItemsService],
})
export class TodoItemsModule {}