// import { useState, useEffect } from "react";
// import axios from "axios";
// import Navbar from "../components/Navbar";
// import { useNavigate, useParams } from "react-router-dom";

// const AdminCreateTask = () => {
//   const { id } = useParams(); // id exists if editing
//   const navigate = useNavigate();

//   const [taskData, setTaskData] = useState({
//     title: "",
//     description: "",
//     priority: "Low",
//     deadline: "",
//     assignedTo: "",
//   });

//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     fetchEmployees();
//     if (id) fetchTask(); // if editing
//   }, []);

//   // Fetch all employees
//   const fetchEmployees = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/users", {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       });
//       setEmployees(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // Fetch task for editing
//   const fetchTask = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/tasks/${id}`, {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       });
//       setTaskData({
//         title: res.data.title,
//         description: res.data.description,
//         priority: res.data.priority,
//         deadline: res.data.deadline?.split("T")[0] || "",
//         assignedTo: res.data.assignedTo || "",
//       });
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // Handle input change
//   const handleChange = (e) => {
//     setTaskData({ ...taskData, [e.target.name]: e.target.value });
//   };

//   // Handle submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (id) {
//         // Edit task
//         await axios.put(`http://localhost:5000/api/tasks/${id}`, taskData, {
//           headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//         });
//       } else {
//         // Create task
//         await axios.post("http://localhost:5000/api/tasks", taskData, {
//           headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//         });
//       }
//       navigate("/admin");
//     } catch (err) {
//       console.log(err);
//       alert("Error saving task");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="flex justify-center p-8">
//         <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             {id ? "Edit Task" : "Create Task"}
//           </h2>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-gray-700 mb-1">Title</label>
//               <input
//                 type="text"
//                 name="title"
//                 value={taskData.title}
//                 onChange={handleChange}
//                 required
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="block text-gray-700 mb-1">Description</label>
//               <textarea
//                 name="description"
//                 value={taskData.description}
//                 onChange={handleChange}
//                 rows="3"
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="block text-gray-700 mb-1">Priority</label>
//               <select
//                 name="priority"
//                 value={taskData.priority}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               >
//                 <option value="Low">Low</option>
//                 <option value="Medium">Medium</option>
//                 <option value="High">High</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-gray-700 mb-1">Deadline</label>
//               <input
//                 type="date"
//                 name="deadline"
//                 value={taskData.deadline}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               />
//             </div>

//             <div>
//               <label className="block text-gray-700 mb-1">Assign To</label>
//               <select
//                 name="assignedTo"
//                 value={taskData.assignedTo}
//                 onChange={handleChange}
//                 className="w-full border p-2 rounded"
//               >
//                 <option value="">Select Employee</option>
//                 {employees.map((emp) => (
//                   <option key={emp._id} value={emp._id}>
//                     {emp.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//             >
//               {id ? "Update Task" : "Create Task"}
//             </button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AdminCreateTask;


import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";

const AdminCreateTask = () => {
  const { id } = useParams(); // id exists if editing
  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Low",
    deadline: "",
    assignedTo: "",
  });

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  // 🔹 Fetch employee list from backend
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setEmployees(res.data); // set employee array
    } catch (err) {
      console.log("Error fetching employees:", err);
    }
  };

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tasks", taskData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/admin");
    } catch (err) {
      console.log(err);
      alert("Error creating task");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex justify-center p-8">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
          <h2 className="text-2xl font-bold mb-6 text-center">Create Task</h2>
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-gray-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={taskData.title}
                onChange={handleChange}
                required
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={taskData.description}
                onChange={handleChange}
                rows="3"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Priority</label>
              <select
                name="priority"
                value={taskData.priority}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Deadline</label>
              <input
                type="date"
                name="deadline"
                value={taskData.deadline}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Assign To</label>
              <select
                name="assignedTo"
                value={taskData.assignedTo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name} ({emp.email})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Create Task
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AdminCreateTask;