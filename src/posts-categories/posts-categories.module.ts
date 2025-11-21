import { Module } from '@nestjs/common';
import { PostsCategoriesService } from './posts-categories.service';
import { PostsCategoriesController } from './posts-categories.controller';

@Module({
  controllers: [PostsCategoriesController],
  providers: [PostsCategoriesService],
})
export class PostsCategoriesModule {}
