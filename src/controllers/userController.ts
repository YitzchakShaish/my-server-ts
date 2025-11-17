import { Request, Response } from 'express';
import { UserService } from '../services/userService';

const userService = new UserService();

export const getAllUsers = (_req: Request, res: Response) => {
  const users = userService.getAllUsers();
  res.json(users);
};

export const getUserById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = userService.getUserById(id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.json(user);
};
