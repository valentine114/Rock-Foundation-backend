import express from "express";

import {
  createStaff,
  getAllStaff,
  getSingleStaff,
  updateStaff,
  deleteStaff,
} from "../controllers/staff.controller.js";


import { authMiddleware } from "../middlewares/authMiddleware.js";

import { roleMiddleware } from "../middlewares/roleMiddleware.js";
const router = express.Router();

router.use(authMiddleware)

// CREATE STAFF
// ADMIN only
router.post(
  "/",
  roleMiddleware("ADMIN"),
  createStaff
);


// GET ALL STAFF
// ADMIN + STAFF
router.get(
  "/",
  roleMiddleware("ADMIN", "STAFF"),
  getAllStaff
);


// GET SINGLE STAFF
// ADMIN + STAFF
router.get(
  "/:id",
  roleMiddleware("ADMIN", "STAFF"),
  getSingleStaff
);


// UPDATE STAFF
// ADMIN only
router.put(
  "/:id",
  roleMiddleware("ADMIN"),
  updateStaff
);


// DELETE STAFF
// ADMIN only
router.delete(
  "/:id",
  roleMiddleware("ADMIN"),
  deleteStaff
);

export default router;