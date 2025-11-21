import { Post } from "src/posts/entities/post.entity";
import { Profile } from "src/profile/entities/profile.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {

      @PrimaryGeneratedColumn()
      id: number

      @Column('text', {
            unique: true
      })
      email: string

      @Column('text', {})
      password: string

      @Column('boolean')
      isActive: boolean

      @Column('text', {
            array: true,
            default: ['user']
      })
      
      roles: string[]

      @OneToOne(() => Profile, (profile) => profile.user, {
            cascade: true
      })
      @JoinColumn()
      profile: Profile

      @OneToMany(() => Post, (post) => post.user, {})
      posts: Post[]
}
