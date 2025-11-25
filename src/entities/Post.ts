import { Entity, Column, ManyToOne } from "typeorm";
import { BaseEntity } from "./BaseEntity";
import { User } from "./User";

@Entity()
export class Post extends BaseEntity {
    @Column()
    title!: string;

    @Column()
    description!: string;

    @ManyToOne(() => User, user => user.posts)
    user!: User;
}
