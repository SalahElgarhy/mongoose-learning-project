import { Router } from "express";
import * as userController from "./user.services.js";
const router = Router();

router.post("/create", userController.createUser);
router.get("/find/:id", userController.findUser);
router.get("/find", userController.findAllUsers);
router.patch("/update/:id", userController.updateUser);
router.delete("/delete/:id", userController.deleteUser);
export default router;