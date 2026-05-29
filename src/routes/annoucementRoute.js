import express from "express";

import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncement,
} from "../controllers/annoucementController.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware)
router.use(roleMiddleware("ADMIN"))

router.post("/announcement", createAnnouncement);
router.get("/getAnnouncement", getAnnouncement);
router.delete("/announcement/:id", deleteAnnouncement);
export default router;
