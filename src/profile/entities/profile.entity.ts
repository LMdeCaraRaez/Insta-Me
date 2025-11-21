import { IsOptional } from "class-validator";
import { User } from "src/user/entities/user.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Profile {

      @PrimaryGeneratedColumn()
      id: number

      @Column('text')
      firstName: string

      @Column('text')
      lastName: string

      @Column('text', {
            nullable: true
      })
      avatarUrl?: string

      @Column('text', {
            nullable: true
      })
      bio?: string

      @OneToOne(() => User, (user) => user.profile)
      user: User
}
