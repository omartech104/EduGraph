import { Controller, Get, Post, Body, UsePipes } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseSchema, type CreateCourseDto } from './dto/courses.dto';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateCourseSchema))
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto);
  }

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }
}