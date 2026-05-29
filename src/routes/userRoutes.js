import express from "express";

import {
  createUser,
  getUsers,
  getSingleUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";


import { authMiddleware } from "../middlewares/authMiddleware.js";

import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.use(roleMiddleware("ADMIN"));

router.post("/", createUser);

router.get("/", getUsers);

router.get("/:id", getSingleUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;