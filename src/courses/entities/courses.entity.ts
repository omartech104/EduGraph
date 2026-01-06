import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Tag } from '../../tags/entities/tags.entity';
import { Student } from '../../students/entities/students.entity';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ default: 'No description provided' })
  Description: string;

  // Self-referencing relationship
  @ManyToOne(() => Course, (course) => course.childCourses, { nullable: true })
  prerequisite: Course;

  @OneToMany(() => Course, (course) => course.prerequisite)
  childCourses: Course[];

  // Many-to-Many with Tags (Owner side)
  @ManyToMany(() => Tag, (tag) => tag.courses)
  @JoinTable() 
  tags: Tag[];

  // Many-to-Many with Students (Owner side)
  @ManyToMany(() => Student, (student) => student.courses)
  @JoinTable()
  students: Student[];
}