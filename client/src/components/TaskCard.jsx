// const TaskCard = ({ task, onStatusChange }) => {
//   const getBadgeColor = (status) => {
//     if (status === "Completed") return "bg-green-500";
//     if (status === "In Progress") return "bg-yellow-500";
//     return "bg-red-500";
//   };

//   return (
//     <div className="bg-white p-5 rounded-lg shadow-md">
//       <h3 className="text-lg font-semibold">{task.title}</h3>
//       <p className="text-gray-600 mt-2">{task.description}</p>

//       <div className="flex justify-between items-center mt-4">
//         <span
//           className={`text-white px-3 py-1 rounded text-sm ${getBadgeColor(
//             task.status
//           )}`}
//         >
//           {task.status}
//         </span>

//         {onStatusChange && (
//           <select
//             value={task.status}
//             onChange={(e) => onStatusChange(task._id, e.target.value)}
//             className="border px-2 py-1 rounded"
//           >
//             <option>Pending</option>
//             <option>In Progress</option>
//             <option>Completed</option>
//           </select>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TaskCard;



import React from "react";

const TaskCard = ({ task, onStatusChange, isAdmin, onEdit, onDelete }) => {
  const { title, description, priority, deadline, status, assignedTo } = task;

  const statusColors = {
    Pending: "bg-yellow-200 text-yellow-800",
    "In Progress": "bg-blue-200 text-blue-800",
    Completed: "bg-green-200 text-green-800",
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-gray-700 mb-2">{description}</p>
      <p className="text-sm text-gray-500 mb-1">
        Priority: <span className="font-semibold">{priority}</span>
      </p>
      {isAdmin && assignedTo && (
        <p className="text-sm text-gray-500 mb-1">
          Assigned To: <span className="font-semibold">{assignedTo.name}</span>
        </p>
      )}
      <p className="text-sm text-gray-500 mb-2">
        Deadline: {deadline ? new Date(deadline).toLocaleDateString() : "-"}
      </p>

      <div className="flex justify-between items-center">
        {/* Status Badge */}
        <span className={`px-2 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}>
          {status}
        </span>

        {/* Status Dropdown */}
        {onStatusChange && (
          <select
            value={status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        )}

        {/* Admin Edit/Delete Buttons */}
        {isAdmin && (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;