import { IsString, Length, MaxLength, IsInt } from "class-validator";

export class PostDto {
  @IsString()
  @Length(2, 20, { message: "Title must be 2–20 characters" })
  title!: string;

  @IsString()
  @MaxLength(40, { message: "Description cannot exceed 40 characters" })
  description!: string;

  @IsInt({ message: "UserId must be a number" })
  userId!: number;
}
