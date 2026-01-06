import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/students.entity';
import { CreateStudentDto } from './dto/students.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  // 1. Create a new student
  async create(createStudentDto: CreateStudentDto) {
    const newStudent = this.studentRepository.create(createStudentDto);
    return await this.studentRepository.save(newStudent);
  }

  // 2. Find ALL students (with their courses and course tags)
  async findAll() {
    return await this.studentRepository.find({
      relations: ['courses', 'courses.tags'], // This nests the data for your frontend
    });
  }

  // 3. Find ONE student by ID
  async findOne(id: number) {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['courses', 'courses.tags'],
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    return student;
  }

}