import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { AiOutlinePlusCircle, AiOutlineLogout } from "react-icons/ai";
import { RiListCheck2 } from "react-icons/ri";
import { BsBoxSeam } from "react-icons/bs";
import { HiOutlineCube } from "react-icons/hi";
import { useEffect } from "react";
import toast from "react-hot-toast";
import NavBar from "./NavBar";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    toast.success("Logged out successfully");
    navigate("/admin-login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen shadow-sm">
        <div className="p-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
            Admin Panel
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavLink
            to="/admin/add"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                ? "bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
              }`
            }
          >
            <AiOutlinePlusCircle className="text-xl" />
            <span className="font-semibold">Add Items</span>
          </NavLink>

          <NavLink
            to="/admin/list"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                ? "bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
              }`
            }
          >
            <RiListCheck2 className="text-xl" />
            <span className="font-semibold">List Items</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                ? "bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
              }`
            }
          >
            <HiOutlineCube className="text-xl" />
            <span className="font-semibold">Order List</span>
          </NavLink>
        </nav>

        {/* Logout Button */}
        <div className="p-4 mt-auto border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 font-semibold"
          >
            <AiOutlineLogout className="text-xl" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <NavBar />
        <div className="flex-1 p-8 md:p-12 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

