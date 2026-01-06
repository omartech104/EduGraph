import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { TagsModule } from './tags/tags.module';
import { pgConfig } from 'dbConfig';

@Module({
  imports: [
    TypeOrmModule.forRoot(pgConfig),
    StudentsModule,
    CoursesModule,
    TagsModule,
  ],
})
export class AppModule {}