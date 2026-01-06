import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Course } from './entities/courses.entity';
import { type CreateCourseDto } from './dto/courses.dto';
import { Tag } from '../tags/entities/tags.entity';
import { Student } from '../students/entities/students.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course) private readonly courseRepo: Repository<Course>,
    @InjectRepository(Tag) private readonly tagRepo: Repository<Tag>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  async create(dto: CreateCourseDto) {
    const { tagIds, studentIds, prerequisiteId, ...courseData } = dto;

    const course = this.courseRepo.create(courseData);

    // FIX: Only search if prerequisiteId is provided to satisfy TS null check
    if (prerequisiteId) {
      const foundPrereq = await this.courseRepo.findOneBy({ id: prerequisiteId });
      if (foundPrereq) {
        course.prerequisite = foundPrereq;
      }
    }

    if (tagIds?.length) {
      course.tags = await this.tagRepo.findBy({ id: In(tagIds) });
    }

    if (studentIds?.length) {
      course.students = await this.studentRepo.findBy({ id: In(studentIds) });
    }

    return this.courseRepo.save(course);
  }

  findAll() {
    return this.courseRepo.find({
      relations: ['tags', 'students', 'prerequisite', 'childCourses'],
    });
  }
}