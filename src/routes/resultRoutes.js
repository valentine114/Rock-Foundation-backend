import express from "express";

import {
  createResult,
  getAllResults,
  getSingleResult,
  updateResult,
  deleteResult,
} from "../controllers/resultController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();


// CREATE RESULT
// STAFF + ADMIN
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "STAFF"),
  createResult
);


// GET ALL RESULTS
// ADMIN + STAFF
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "STAFF"),
  getAllResults
);


// GET SINGLE RESULT
// ADMIN + STAFF + STUDENT
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "STAFF", "STUDENT"),
  getSingleResult
);


// UPDATE RESULT
// STAFF + ADMIN
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "STAFF"),
  updateResult
);


// DELETE RESULT
// ADMIN only
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteResult
);

export default router;