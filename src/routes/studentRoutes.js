import express from "express";

import {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/student.controller.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

import { roleMiddleware } from "../middlewares/roleMiddleware.js";
const router = express.Router();

router.use(authMiddleware)

// CREATE STUDENT
// ADMIN only
router.post(
  "/",
  roleMiddleware("ADMIN"),
  createStudent
);


// GET ALL STUDENTS
// ADMIN + STAFF
router.get(
  "/",
  roleMiddleware("ADMIN", "STAFF"),
  getAllStudents
);


// GET SINGLE STUDENT
// ADMIN + STAFF + STUDENT
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "STAFF", "STUDENT"),
  getSingleStudent
);


// UPDATE STUDENT
// ADMIN only
router.put(
  "/:id",
  roleMiddleware("ADMIN"),
  updateStudent
);


// DELETE STUDENT
// ADMIN only
router.delete(
  "/:id",
  roleMiddleware("ADMIN"),
  deleteStudent
);

export default router;