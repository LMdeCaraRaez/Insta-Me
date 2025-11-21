import { PartialType } from '@nestjs/mapped-types';
import { CreatePostsCategoryDto } from './create-posts-category.dto';

export class UpdatePostsCategoryDto extends PartialType(CreatePostsCategoryDto) {}
