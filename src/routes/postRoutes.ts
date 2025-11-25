import { Router } from "express";
import { createPost, getAllPosts, getPostsByUser, searchPostsHandler } from "../controllers/PostController";
import { checkUserExists } from "../middleware/checkUserExists";

const router = Router();

router.post("/posts",checkUserExists, createPost);
router.get("/posts", getAllPosts);
router.get("/posts/user/:userId" ,checkUserExists, getPostsByUser);
router.post("/posts/search",  searchPostsHandler);



export default router;
