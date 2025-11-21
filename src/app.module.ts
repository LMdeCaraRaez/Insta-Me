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
      port: +process.env.DB_PORT!,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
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
