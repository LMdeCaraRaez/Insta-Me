import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PostsCategoriesService } from './posts-categories.service';
import { CreatePostsCategoryDto } from './dto/create-posts-category.dto';
import { UpdatePostsCategoryDto } from './dto/update-posts-category.dto';

@Controller('posts-categories')
export class PostsCategoriesController {
  constructor(private readonly postsCategoriesService: PostsCategoriesService) {}

  @Post()
  create(@Body() createPostsCategoryDto: CreatePostsCategoryDto) {
    return this.postsCategoriesService.create(createPostsCategoryDto);
  }

  @Get()
  findAll() {
    return this.postsCategoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsCategoriesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePostsCategoryDto: UpdatePostsCategoryDto) {
    return this.postsCategoriesService.update(+id, updatePostsCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsCategoriesService.remove(+id);
  }
}
