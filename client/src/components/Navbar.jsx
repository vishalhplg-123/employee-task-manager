// import { Link, useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const role = localStorage.getItem("role");

//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   return (
//     <nav className="bg-slate-900 text-white px-8 py-4 shadow-md">
//       <div className="flex justify-between items-center max-w-7xl mx-auto">
//         <h1 className="text-xl font-bold">Task Manager</h1>

//         <div className="flex items-center gap-6">
//           {role === "admin" && (
//             <Link to="/admin" className="hover:text-blue-400">
//               Dashboard
//             </Link>
             
//           )}

//           {role === "employee" && (
//             <Link to="/employee" className="hover:text-blue-400">
//               My Tasks
//             </Link>
//           )}

//           <button
//             onClick={logout}
//             className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-slate-900 text-white px-8 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="text-xl font-bold">Task Manager</h1>

        <div className="flex items-center gap-6">
          {role === "admin" && (
            <>
              <Link to="/admin" className="hover:text-blue-400">
                Dashboard
              </Link>
              <Link
                to="/admin/create-task"
                className="hover:text-blue-400"
              >
                Create Task
              </Link>
            </>
          )}

          {role === "employee" && (
            <Link to="/employee" className="hover:text-blue-400">
              My Tasks
            </Link>
          )}

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;