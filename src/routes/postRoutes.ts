import { Router } from "express";
import { createPost, getAllPosts, getPostsByUser } from "../controllers/PostController";

const router = Router();

router.post("/posts", createPost);
router.get("/posts", getAllPosts);
router.get("/posts/user/:userId", getPostsByUser);


export default router;
