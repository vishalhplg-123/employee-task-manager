// import express from "express";
// import { protect } from "../middleware/authMiddleware.js";
// import { isAdmin } from "../middleware/roleMiddleware.js";
// import {
//   createTask,
//    getMyTasks,
//    submitTask,
//   getTasks,
//   updateTask,
//   deleteTask,
//   getAdminStats,
//   upload
// } from "../controllers/taskController.js";

// const router = express.Router();

// router.get("/", protect, getTasks);
// router.get("/mytasks", protect, getMyTasks);
// router.post("/", protect, isAdmin, createTask);
// router.put("/:id", protect, updateTask);
// router.delete("/:id", protect, isAdmin, deleteTask);
// router.get("/admin/stats", protect, isAdmin, getAdminStats);
// router.put("/:id/submit", protect,upload.single("file"), submitTask); 

// export default router;



import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";
import {
  createTask,
  getTasks,
  getMyTasks,
  submitTask,
  updateTask,
  deleteTask,
  getAdminStats,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", protect, getTasks);
router.get("/mytasks", protect, getMyTasks);
router.post("/", protect, isAdmin, createTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, isAdmin, deleteTask);
router.put("/:id/submit", protect, submitTask); // Employee submit text
router.get("/admin/stats", protect, isAdmin, getAdminStats);

export default router;