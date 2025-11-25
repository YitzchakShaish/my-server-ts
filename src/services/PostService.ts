import { AppDataSource } from "../config/datasource";
import { Post } from "../entities/Post";
import { PostDto } from "../dto/Post.dto";

export class PostService {
    private postRepo = AppDataSource.getRepository(Post);
    async createPost(dto: PostDto) {
        const post = new Post();
        post.title = dto.title;
        post.description = dto.description;
        post.user = { id: dto.userId } as any;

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
        const posts = await this.postRepo.find({
            where: { user: { id: userId } },
        });

        return { success: true, posts };
    }

    async searchPosts(searchText?: string, page = 1, limit = 10) {
        limit = Math.min(limit, 100);
        page = Math.max(page, 1);

        const qb = this.postRepo
            .createQueryBuilder("post")
            .leftJoinAndSelect("post.user", "user")
            .orderBy("post.createdAt", "DESC")
            .skip((page - 1) * limit)
            .take(limit);

        if (searchText) {
            qb.where(
                "post.title LIKE :text OR post.description LIKE :text",
                { text: `%${searchText}%` }
            );

        }

        const [posts, total] = await qb.getManyAndCount();

        return {
            success: true,
            posts,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

}
