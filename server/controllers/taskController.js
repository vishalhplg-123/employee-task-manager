// // import Task from "../models/Task.js";
// // import User from "../models/User.js";

// // export const createTask = async (req, res) => {
// //   const task = await Task.create(req.body);
// //   res.status(201).json(task);
// // };

// // export const getTasks = async (req, res) => {
// //   if (req.user.role === "admin") {
// //     const tasks = await Task.find().populate("assignedTo", "name email");
// //     return res.json(tasks);
// //   }

// //   const tasks = await Task.find({ assignedTo: req.user.id });
// //   res.json(tasks);
// // };

// // export const submitTask = async (req, res) => {
// //   const task = await Task.findById(req.params.id);
// //   if (!task) return res.status(404).json({ message: "Task not found" });
// //   if (task.assignedTo.toString() !== req.user.id)
// //     return res.status(403).json({ message: "Not allowed" });

// //   // Toggle submit
// //   task.submittedByEmployee = !task.submittedByEmployee;
// //   task.status = task.submittedByEmployee ? "Completed" : "Pending";

// //   await task.save();
// //   res.json(task);
// // };

// // export const getMyTasks = async (req, res) => {
// //   try {
// //     const tasks = await Task.find({ assignedTo: req.user.id });
// //     res.json(tasks);
// //   } catch (error) {
// //     res.status(500).json({ message: "Server Error" });
// //   }
// // };

// // export const updateTask = async (req, res) => {
// //   const task = await Task.findByIdAndUpdate(
// //     req.params.id,
// //     req.body,
// //     { new: true }
// //   );

// //   res.json(task);
// // };

// // export const deleteTask = async (req, res) => {
// //   await Task.findByIdAndDelete(req.params.id);
// //   res.json({ message: "Task deleted" });
// // };

// // export const getAdminStats = async (req, res) => {
// //   const totalTasks = await Task.countDocuments();
// //   const completedTasks = await Task.countDocuments({ status: "Completed" });
// //   const pendingTasks = await Task.countDocuments({ status: "Pending" });
// //   const totalUsers = await User.countDocuments({ role: "employee" });

// //   res.json({
// //     totalTasks,
// //     completedTasks,
// //     pendingTasks,
// //     totalUsers
// //   });
// // };


// import Task from "../models/Task.js";
// import User from "../models/User.js";
// import multer from "multer";
// import path from "path";

// // ------------------ MULTER CONFIG ------------------
// // Save uploaded files to "uploads/" folder
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // Make sure this folder exists
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });

// export const upload = multer({ storage });

// // ------------------ CREATE TASK ------------------
// export const createTask = async (req, res) => {
//   try {
//     const task = await Task.create(req.body);
//     res.status(201).json(task);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error creating task" });
//   }
// };

// // ------------------ GET TASKS ------------------
// export const getTasks = async (req, res) => {
//   try {
//     if (req.user.role === "admin") {
//       const tasks = await Task.find().populate("assignedTo", "name email");
//       return res.json(tasks);
//     }

//     const tasks = await Task.find({ assignedTo: req.user.id });
//     res.json(tasks);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error fetching tasks" });
//   }
// };

// // ------------------ GET MY TASKS (EMPLOYEE) ------------------
// export const getMyTasks = async (req, res) => {
//   try {
//     const tasks = await Task.find({ assignedTo: req.user.id });
//     res.json(tasks);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // ------------------ SUBMIT / UNSUBMIT TASK ------------------
// export const submitTask = async (req, res) => {
//   try {
//     const task = await Task.findById(req.params.id);
//     if (!task) return res.status(404).json({ message: "Task not found" });

//     // Only assigned employee can submit
//     if (task.assignedTo.toString() !== req.user.id)
//       return res.status(403).json({ message: "Not allowed" });

//     // Toggle submit
//     task.submittedByEmployee = !task.submittedByEmployee;
//     task.status = task.submittedByEmployee ? "Completed" : "Pending";

//     // If file uploaded
//     if (req.file) {
//       task.submittedFile = req.file.path;
//     }

//     await task.save();
//     res.json(task);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error submitting task" });
//   }
// };

// // ------------------ UPDATE TASK ------------------
// export const updateTask = async (req, res) => {
//   try {
//     const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json(task);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error updating task" });
//   }
// };

// // ------------------ DELETE TASK ------------------
// export const deleteTask = async (req, res) => {
//   try {
//     await Task.findByIdAndDelete(req.params.id);
//     res.json({ message: "Task deleted" });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error deleting task" });
//   }
// };

// // ------------------ ADMIN STATS ------------------
// export const getAdminStats = async (req, res) => {
//   try {
//     const totalTasks = await Task.countDocuments();
//     const completedTasks = await Task.countDocuments({ status: "Completed" });
//     const pendingTasks = await Task.countDocuments({ status: "Pending" });
//     const totalUsers = await User.countDocuments({ role: "employee" });

//     res.json({
//       totalTasks,
//       completedTasks,
//       pendingTasks,
//       totalUsers,
//     });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Error fetching stats" });
//   }
// };

import Task from "../models/Task.js";
import User from "../models/User.js";

// Create Task
export const createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

// Get all tasks (Admin) or assigned tasks (Employee)
export const getTasks = async (req, res) => {
  if (req.user.role === "admin") {
    const tasks = await Task.find().populate("assignedTo", "name email");
    return res.json(tasks);
  }

  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
};

// Get tasks assigned to logged-in employee
export const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Employee submits text
export const submitTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.assignedTo.toString() !== req.user.id)
      return res.status(403).json({ message: "Not allowed" });

    // Update submitted text from employee
    task.submittedText = req.body.text || ""; // Employee text
    task.status = "Completed"; // Automatically mark complete
    await task.save();

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update Task (Admin)
export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(task);
};

// Delete Task (Admin)
export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};

// Admin dashboard stats
export const getAdminStats = async (req, res) => {
  const totalTasks = await Task.countDocuments();
  const completedTasks = await Task.countDocuments({ status: "Completed" });
  const pendingTasks = await Task.countDocuments({ status: "Pending" });
  const totalUsers = await User.countDocuments({ role: "employee" });

  res.json({
    totalTasks,
    completedTasks,
    pendingTasks,
    totalUsers,
  });
};