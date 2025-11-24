import { Entity, Column, OneToMany } from "typeorm";
import { IsEmail, Length } from "class-validator";
import { BaseEntity } from "./BaseEntity";
import { Post } from "./Post";



@Entity()
export class User extends BaseEntity {
  @Column()
  @Length(2, 20, { message: "Name must be 2–20 characters" })
  name!: string;

  @Column({ unique: true })
  @IsEmail({}, { message: "Email is invalid" })
  email!: string;

  @OneToMany(() => Post, post => post.user)
  posts!: Post[];
}
