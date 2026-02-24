// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import Navbar from "../components/Navbar";
// // import TaskCard from "../components/TaskCard";

// // const EmployeeDashboard = () => {
// //   const [tasks, setTasks] = useState([]);

// //   useEffect(() => {
// //     fetchTasks();
// //   }, []);

// //   const fetchTasks = async () => {
// //     const res = await axios.get("http://localhost:5000/api/tasks", {
// //       headers: {
// //         Authorization: `Bearer ${localStorage.getItem("token")}`,
// //       },
// //     });
// //     setTasks(res.data);
// //   };

// //   const updateStatus = async (id, status) => {
// //     await axios.put(
// //       `http://localhost:5000/api/tasks/${id}`,
// //       { status },
// //       {
// //         headers: {
// //           Authorization: `Bearer ${localStorage.getItem("token")}`,
// //         },
// //       }
// //     );
// //     fetchTasks();
// //   };

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="p-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
// //         {tasks.map((task) => (
// //           <TaskCard
// //             key={task._id}
// //             task={task}
// //             onStatusChange={updateStatus}
// //           />
// //         ))}
// //       </div>
// //     </>
// //   );
// // };

// // export default EmployeeDashboard;




// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import Navbar from "../components/Navbar";

// // const EmployeeDashboard = () => {
// //   const [tasks, setTasks] = useState([]);

// //   useEffect(() => {
// //     fetchTasks();
// //   }, []);

// //   const fetchTasks = async () => {
// //     const res = await axios.get("http://localhost:5000/api/tasks/mytasks", {
// //       headers: {
// //         Authorization: `Bearer ${localStorage.getItem("token")}`,
// //       },
// //     });
// //     setTasks(res.data);
// //   };

// //   // Employee submits or un-submits task
// //   const toggleSubmit = async (id) => {
// //     try {
// //       await axios.put(
// //         `http://localhost:5000/api/tasks/${id}/submit`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${localStorage.getItem("token")}`,
// //           },
// //         }
// //       );
// //       fetchTasks();
// //     } catch (err) {
// //       console.log(err);
// //       alert("Error submitting/unsubmitting task");
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />
// //       <div className="p-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
// //         {tasks.map((task) => (
// //           <div
// //             key={task._id}
// //             className="border p-4 rounded shadow bg-white flex flex-col justify-between"
// //           >
// //             <h3 className="font-bold text-lg mb-2">{task.title}</h3>
// //             <p className="text-gray-700 mb-2">{task.description}</p>
// //             <p className="text-sm text-gray-500 mb-2">Priority: {task.priority}</p>
// //             <p className="text-sm text-gray-500 mb-2">
// //               Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}
// //             </p>

// //             {/* Submit / Unsubmit Button */}
// //             <button
// //               onClick={() => toggleSubmit(task._id)}
// //               className={`mt-2 py-2 rounded ${
// //                 task.submittedByEmployee
// //                   ? "bg-red-500 text-white hover:bg-red-600"
// //                   : "bg-green-500 text-white hover:bg-green-600"
// //               }`}
// //             >
// //               {task.submittedByEmployee ? "Unsubmit Task" : "Submit Task"}
// //             </button>

// //             <p className="mt-2 text-sm">
// //               Status:{" "}
// //               <span
// //                 className={`font-semibold ${
// //                   task.status === "Completed" ? "text-green-600" : "text-yellow-600"
// //                 }`}
// //               >
// //                 {task.status}
// //               </span>
// //             </p>
// //           </div>
// //         ))}
// //       </div>
// //     </>
// //   );
// // };

// // export default EmployeeDashboard;



// import { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";

// const EmployeeDashboard = () => {
//   const [tasks, setTasks] = useState([]);
//   const [selectedFiles, setSelectedFiles] = useState({}); // {taskId: File}

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     const res = await axios.get("http://localhost:5000/api/tasks/mytasks", {
//       headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//     });
//     setTasks(res.data);
//   };

//   const handleFileChange = (taskId, file) => {
//     setSelectedFiles({ ...selectedFiles, [taskId]: file });
//   };

//   const toggleSubmit = async (task) => {
//     const formData = new FormData();
//     if (selectedFiles[task._id]) {
//       formData.append("file", selectedFiles[task._id]);
//     }

//     try {
//       await axios.put(
//         `http://localhost:5000/api/tasks/${task._id}/submit`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       fetchTasks();
//     } catch (err) {
//       console.log(err);
//       alert("Error submitting/unsubmitting task");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="p-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
//         {tasks.map((task) => (
//           <div
//             key={task._id}
//             className="border p-4 rounded shadow bg-white flex flex-col justify-between"
//           >
//             <h3 className="font-bold text-lg mb-2">{task.title}</h3>
//             <p className="text-gray-700 mb-2">{task.description}</p>
//             <p className="text-sm text-gray-500 mb-2">Priority: {task.priority}</p>
//             <p className="text-sm text-gray-500 mb-2">
//               Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}
//             </p>

//             {/* File Upload */}
//             <input
//               type="file"
//               onChange={(e) => handleFileChange(task._id, e.target.files[0])}
//               className="mb-2"
//             />

//             <button
//               onClick={() => toggleSubmit(task)}
//               className={`mt-2 py-2 rounded ${
//                 task.submittedByEmployee
//                   ? "bg-red-500 text-white hover:bg-red-600"
//                   : "bg-green-500 text-white hover:bg-green-600"
//               }`}
//             >
//               {task.submittedByEmployee ? "Unsubmit Task" : "Submit Task"}
//             </button>

//             <p className="mt-2 text-sm">
//               Status:{" "}
//               <span
//                 className={`font-semibold ${
//                   task.status === "Completed" ? "text-green-600" : "text-yellow-600"
//                 }`}
//               >
//                 {task.status}
//               </span>
//             </p>

//             {task.submittedFile && (
//               <a
//                 href={`http://localhost:5000/${task.submittedFile}`}
//                 target="_blank"
//                 className="text-blue-500 text-sm mt-1 underline"
//               >
//                 View Submitted File
//               </a>
//             )}
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default EmployeeDashboard;




import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const EmployeeDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState({}); // Store text per task

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks/mytasks", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setTasks(res.data);
  };

  const submitText = async (taskId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${taskId}/submit`,
        { text: text[taskId] || "" },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Error submitting task");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="border p-4 rounded shadow bg-white flex flex-col"
          >
            <h3 className="font-bold text-lg mb-2">{task.title}</h3>
            <p className="text-gray-700 mb-2">{task.description}</p>
            <p className="text-sm text-gray-500 mb-2">Priority: {task.priority}</p>
            <p className="text-sm text-gray-500 mb-2">
              Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A"}
            </p>

            {/* Text Input */}
            <textarea
              placeholder="Enter your submission here..."
              value={text[task._id] || ""}
              onChange={(e) => setText({ ...text, [task._id]: e.target.value })}
              className="border p-2 rounded mb-2 w-full"
            />

            <button
              onClick={() => submitText(task._id)}
              className="bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              Submit Task
            </button>

            <p className="mt-2 text-sm">
              Status:{" "}
              <span
                className={`font-semibold ${
                  task.status === "Completed" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {task.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default EmployeeDashboard;