import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Course } from '../../courses/entities/courses.entity';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 'Unknown' })
  firstName: string;

  @Column({ default: 'Unknown' })
  lastName: string;

  @ManyToMany(() => Course, (course) => course.students)
  courses: Course[];
}