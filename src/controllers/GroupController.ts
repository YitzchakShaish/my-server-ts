import { Request, Response } from "express";
import { GroupService } from "../services/GroupService";

const groupService = new GroupService();

export async function createGroup(req: Request, res: Response) {
    const { name } = req.body;
    const result = await groupService.createGroup(name);
    return res.status(201).json(result);
}

export async function getAllGroups(_req: Request, res: Response) {
    const result = await groupService.getAllGroupsWithCounts();
    return res.status(200).json(result);
}


export async function addUserToGroup(req: Request, res: Response) {
    const { userId, groupId } = req.body;
    const result = await groupService.addUserToGroup(userId, groupId);
    if (!result.success) return res.status(404).json(result);
    return res.status(200).json(result);
}
