import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { TodoList } from '../todo_lists/todo_list.entity';

@Entity()
export class TodoItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ default: false })
  completed: boolean;

  @Column()
  todoListId: number;

  @ManyToOne(() => TodoList, { nullable: false, onDelete: 'CASCADE' })
  todoList: TodoList;
}