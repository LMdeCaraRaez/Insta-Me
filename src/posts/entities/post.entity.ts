import { Category } from "src/categories/entities/category.entity";
import { User } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Post {

      @PrimaryGeneratedColumn()
      id: number

      @Column('text')
      title: string

      @Column('text')
      content: string

      @CreateDateColumn()
      createdAt: Date

      @ManyToOne(() => User, (user) => user.posts)
      user: User

      categories: Category[]
}
