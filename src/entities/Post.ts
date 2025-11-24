import { Entity, Column, ManyToOne } from "typeorm";
import { Length, MaxLength, } from "class-validator";
import { BaseEntity } from "./BaseEntity";
import { User } from "./User";

@Entity()
export class Post extends BaseEntity {
    @Column()
    @Length(2, 20, { message: "title must be 2–20 characters" })
    title!: string;

    @Column()
    @MaxLength(40, { message: "Description cannot exceed 40 characters" })
    description!: string;

    @ManyToOne(() => User, user => user.posts)
    user!: User;
}
