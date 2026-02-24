import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalUsers: 0,
  });
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, []);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch dashboard stats
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks/admin/stats", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Update task status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchTasks();
      fetchStats();
    } catch (err) {
      console.log(err);
      alert("Error deleting task");
    }
  };

  // Edit task (open modal or navigate)
  const handleEditTask = (task) => {
    setEditingTask(task);
    // Optional: navigate(`/admin/edit-task/${task._id}`) if using edit page
  };

  return (
    <>
      <Navbar />

      <div className="p-8 max-w-7xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-gray-500">Total Tasks</h3>
            <p className="text-2xl font-bold">{stats.totalTasks}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-gray-500">Completed</h3>
            <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-gray-500">Pending</h3>
            <p className="text-2xl font-bold text-yellow-500">{stats.pendingTasks}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-gray-500">Employees</h3>
            <p className="text-2xl font-bold">{stats.totalUsers}</p>
          </div>
        </div>

        {/* Create Task Button */}
        <div className="flex justify-end mb-6">
          <Link
            to="/admin/create-task"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Create Task
          </Link>
        </div>

        {/* Tasks Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              isAdmin={true}
              onStatusChange={updateStatus}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;