import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  addComplaint,
  getComplaints,
  updateStatus,
  searchComplaint,
  deleteComplaint,
} from "../controllers/complaintController.js";

const router = express.Router();

router.post(
  "/",
  protect,
  addComplaint
);

router.get(
  "/",
  protect,
  getComplaints
);

router.put(
  "/:id",
  protect,
  updateStatus
);

router.get(
  "/search",
  protect,
  searchComplaint
);

router.get(
  "/search/location",
  protect,
  searchComplaint
);

router.delete(
  "/:id",
  protect,
  deleteComplaint
);

export default router;
