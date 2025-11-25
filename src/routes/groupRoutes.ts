import { Router } from "express";
import { createGroup, getAllGroups, addUserToGroup } from "../controllers/GroupController";

const router = Router();

router.post("/groups", createGroup);
router.get("/groups", getAllGroups);
router.post("/groups/add-user", addUserToGroup);

export default router;
