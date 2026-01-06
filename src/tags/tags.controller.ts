import { Controller, Get, Post, Body, Param, Delete, UsePipes, ParseIntPipe } from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagSchema, type CreateTagDto } from './dto/tags.dto';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateTagSchema))
  create(@Body() createTagDto: CreateTagDto) {
    return this.tagsService.create(createTagDto);
  }

  @Get()
  findAll() {
    return this.tagsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tagsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tagsService.remove(id);
  }
}