import { AppDataSource } from "../config/datasource";
import { User } from "../entities/User";
import { Request, Response, NextFunction } from "express";

export const checkUserExists = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userIdFromBody = req.body?.userId ? parseInt(req.body.userId) : undefined;
    const userIdFromParams = req.params?.userId ? parseInt(req.params.userId) : undefined;

    const userId = userIdFromBody ?? userIdFromParams;
    // console.log("userIdFromBody:", userIdFromBody);
    // console.log("userIdFromParams:", userIdFromParams);
    // console.log("Final userId:", userId);
    if (!userId || isNaN(userId)) {
      return res.status(400).json({ error: "Invalid or missing userId" });
    }
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id: userId } });

    if (!user) {
      return res.status(404).json({ status: "error", message: "User not found" });
    }
    return next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

