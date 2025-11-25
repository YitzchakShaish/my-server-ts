import { Entity, Column, OneToMany, ManyToMany, JoinTable } from "typeorm";
import { IsEmail, Length } from "class-validator";
import { BaseEntity } from "./BaseEntity";
import { Post } from "./Post";
import { Group } from "./Group";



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

  @ManyToMany(() => Group, group => group.users)
  @JoinTable()
  groups!: Group[];
}
