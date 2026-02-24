// import mongoose from "mongoose";

// const taskSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true
//     },
//     description: String,
//     priority: {
//       type: String,
//       enum: ["Low", "Medium", "High"],
//       default: "Low"
//     },
//     deadline: Date,
//     status: {
//       type: String,
//       enum: ["Pending", "In Progress", "Completed"],
//       default: "Pending"
//     },
//     assignedTo: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User"
//     }
//     ,
//      submittedByEmployee: {
//       type: Boolean,
//       default: false
//     }
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Task", taskSchema);




// import mongoose from "mongoose";

// const taskSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: String,
//     priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
//     deadline: Date,
//     status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
//     assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

//     // New fields for submission
//     submittedByEmployee: { type: Boolean, default: false },
//     submittedFile: { type: String } // path of uploaded file
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Task", taskSchema);


import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    deadline: Date,
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    submittedText: { type: String, default: "" }, // Employee submitted text
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);