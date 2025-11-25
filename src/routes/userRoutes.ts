import { Router } from "express";
import { createUser, getAllUsers, getUserById, getUserGroups } from "../controllers/UserController";


const router = Router();

router.get("/users", getAllUsers);

router.get("/users/:id", getUserById);

router.post("/users", createUser); 

router.get("/users/:id/groups", getUserGroups);



export default router;
