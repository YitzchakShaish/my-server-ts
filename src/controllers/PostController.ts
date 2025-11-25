import { Request, Response } from "express";
import { PostService } from "../services/PostService";
import { PostDto } from "../dto/Post.dto";
import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";
import { SearchPostsDto } from "../dto/Search-posts.dto";

const postService = new PostService();

export async function createPost(req: Request, res: Response) {
  const dto = Object.assign(new PostDto(), req.body);

  const errors = await validate(dto);
  if (errors.length > 0) {
    return res.status(400).json({ status: "error", errors });
  }

  const result = await postService.createPost(dto);
  if (!result.success) {
    return res.status(500).json(result);
  }

  return res.status(201).json(result.post);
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

  // if (!result.success) {
  //   return res.status(404).json({
  //     status: "error",
  //     message: result
  //   });
  // }

  return res.status(200).json({
    status: "success",
    data: result.posts
  });
}

export async function searchPostsHandler(req: Request, res: Response) {
  const dto = plainToInstance(SearchPostsDto, req.query);
  const errors = await validate(dto);
  if (errors.length) {
    return res.status(400).json({ status: "error", errors });
  }

  try {
    const result = await postService.searchPosts(dto.searchText, dto.page, dto.limit);
    return res.json({ status: "success", data: result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: "error", message: "Server error" });
  }
}