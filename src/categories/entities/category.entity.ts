import { Post } from "src/posts/entities/post.entity";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Category {
      @PrimaryGeneratedColumn()
      id: number

      @Column('text')
      name: string

      @Column('text', {
            nullable: true
      })
      description?: string

      posts: Post[]
}
