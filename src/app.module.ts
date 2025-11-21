import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModule } from './posts/posts.module';
import { UserModule } from './user/user.module';
import { CategoriesModule } from './categories/categories.module';
import { CommonModule } from './common/common.module';
import { PostsCategoriesModule } from './posts-categories/posts-categories.module';

@Module({
  imports: [

    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'supercontra1111',
      database: 'instame',
      autoLoadEntities: true,
      synchronize: true,
    }),

    PostsModule,
    UserModule,
    CategoriesModule,
    CommonModule,
    PostsCategoriesModule,

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
