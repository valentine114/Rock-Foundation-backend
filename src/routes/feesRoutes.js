import express from "express";

import {
  createSchoolFees,
  getAllSchoolFees,
  getSingleSchoolFees,
  updateSchoolFees,
  deleteSchoolFees,
} from "../controllers/fees.controller.js";


import { authMiddleware } from "../middlewares/authMiddleware.js";

import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();


// CREATE FEES
// ADMIN only
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createSchoolFees
);


// GET ALL FEES
// ADMIN only
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllSchoolFees
);


// GET SINGLE FEES
// ADMIN + STUDENT
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "STUDENT"),
  getSingleSchoolFees
);


// UPDATE FEES
// ADMIN only
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateSchoolFees
);


// DELETE FEES
// ADMIN only
router.delete(
  "/:id",
  authMiddleware,
 roleMiddleware("ADMIN"),
  deleteSchoolFees
);

export default router;