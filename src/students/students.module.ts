import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { Student } from './entities/students.entity';

@Module({
  // This line is what fixes the "StudentRepository" dependency error
  imports: [TypeOrmModule.forFeature([Student])], 
  controllers: [StudentsController],
  providers: [StudentsService],
  exports: [TypeOrmModule], // Export this so CoursesModule can use StudentRepository
})
export class StudentsModule {}