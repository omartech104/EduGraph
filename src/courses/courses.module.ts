import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
// Entities
import { Course } from './entities/courses.entity';
import { Tag } from '../tags/entities/tags.entity';
import { Student } from '../students/entities/students.entity';

@Module({
  imports: [
    // This array provides the 3 specific repositories needed by CoursesService
    TypeOrmModule.forFeature([Course, Tag, Student]),
  ],
  controllers: [CoursesController],
  providers: [CoursesService],
  // We export TypeOrmModule so other modules importing CoursesModule 
  // can access the CourseRepository if needed
  exports: [TypeOrmModule], 
})
export class CoursesModule {}