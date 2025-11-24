import { AppDataSource } from "../config/datasource";
import { Post } from "../entities/Post";
import { validate } from "class-validator";
import { User } from "../entities/User";

export class PostService {
    private postRepo = AppDataSource.getRepository(Post);
    private userRepo = AppDataSource.getRepository(User);

    async createPost(title: string, description: string, userId: number) {
        const post = new Post();
        post.title = title;
        post.description = description;

        post.user = { id: userId } as any;

        const errors = await validate(post);
        if (errors.length > 0) {
            return {
                success: false,
                errors: errors.map(err => ({
                    field: err.property,
                    messages: Object.values(err.constraints || {})
                }))
            };
        }

        try {
            const saved = await this.postRepo.save(post);
            return { success: true, post: saved };
        } catch (err) {
            return { success: false, message: "Database error", details: err };
        }
    }

    async getAllPosts() {
        return this.postRepo.find({ relations: ["user"] }); 
    }

    async getPostsByUserId(userId: number) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) {
            return { success: false, message: "User not found" };
        }
        const posts = await this.postRepo.find({
            where: { user: { id: userId } },
        });

        return { success: true, posts };
    }
}
