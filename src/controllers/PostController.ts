import { Request, Response } from "express";
import { PostService } from "../services/PostService";

const postService = new PostService();

export async function createPost(req: Request, res: Response) {
  const { title, description, userId } = req.body;

  const result = await postService.createPost(title, description, userId);

  if (!result.success) {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
      errors: result.errors || result
    });
  }

  return res.status(201).json({
    status: "success",
    data: result.post
  });
}

export async function getAllPosts(_req: Request, res: Response) {
  const posts = await postService.getAllPosts();
  return res.status(200).json({
    status: "success",
    data: posts
  });
}

export async function getPostsByUser(req: Request, res: Response) {
  const userId = parseInt(req.params.userId);

  const result = await postService.getPostsByUserId(userId);

  if (!result.success) {
    return res.status(404).json({
      status: "error",
      message: result.message
    });
  }

  return res.status(200).json({
    status: "success",
    data: result.posts
  });
}