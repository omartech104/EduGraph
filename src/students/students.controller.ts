import { Controller, Post, Body, UsePipes, Param, Get } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentSchema, type CreateStudentDto } from './dto/students.dto';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateStudentSchema)) // Apply Zod here
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentsService.findOne(+id);
  }
}