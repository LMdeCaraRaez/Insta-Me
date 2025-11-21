import { Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class PostsCategory {

      @PrimaryGeneratedColumn()
      id: number;
      
      postIds: number[];


      categoryIds: number[];

}
