import express from "express";
import { getAllEmployees } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// GET /api/users → return all employees
router.get("/", protect, isAdmin, getAllEmployees);

export default router;