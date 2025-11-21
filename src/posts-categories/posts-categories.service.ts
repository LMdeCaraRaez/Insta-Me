import { Injectable } from '@nestjs/common';
import { CreatePostsCategoryDto } from './dto/create-posts-category.dto';
import { UpdatePostsCategoryDto } from './dto/update-posts-category.dto';

@Injectable()
export class PostsCategoriesService {
  create(createPostsCategoryDto: CreatePostsCategoryDto) {
    return 'This action adds a new postsCategory';
  }

  findAll() {
    return `This action returns all postsCategories`;
  }

  findOne(id: number) {
    return `This action returns a #${id} postsCategory`;
  }

  update(id: number, updatePostsCategoryDto: UpdatePostsCategoryDto) {
    return `This action updates a #${id} postsCategory`;
  }

  remove(id: number) {
    return `This action removes a #${id} postsCategory`;
  }
}
