import { UserService } from "../services/UserService";
import { Request, Response } from "express";

const userService = new UserService();



export async function getAllUsers(_req, res) {
  const result = await userService.getAllUsers();
  
  if (!result.success) {
    return res.status(500).json({
      status: "error",
      message: result.error,
      details: result.details
    });
  }
  
  return res.status(200).json({
    status: "success",
    data: result.data
  });
}




export async function getUserById(req: Request, res: Response) {
  const id =  parseInt(req.params.id);
  const result = await userService.getUserById(id);
  if (!result.success) {
    return res.status(
      result.message === "User not found" ? 404 : 500
    ).json({ status: "error", message: result.message });
  }

  return res.status(200).json({ status: "success", data: result.data });
}

export async function createUser(req, res) {
  const { name, email } = req.body;
  const result = await userService.createUser(name, email);

  if (!result.success) {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
      errors: result.errors
    });
  }

  return res.status(201).json({
    status: "success",
    data: result.user
  });
}

export async function getUserGroups(req: Request, res: Response) {
    const userId = parseInt(req.params.id);
    const result = await userService.getUserGroups(userId);
    if (!result.success) return res.status(404).json(result);
    return res.status(200).json(result);
}