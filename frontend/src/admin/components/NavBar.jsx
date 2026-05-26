import { useNavigate } from "react-router-dom"
import { AiOutlineLogout, AiOutlineUser } from "react-icons/ai"
import toast from "react-hot-toast"

function NavBar() {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem("adminToken")
        toast.success("Logged out successfully")
        navigate('/admin-login')
    }

    return (
        <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-10">
            <div className="flex items-center gap-4">
                <div className="md:hidden">
                    {/* Mobile Menu Toggle could go here */}
                </div>
                <h2 className="text-xl font-bold text-slate-800">E-suuq <span className="text-indigo-600">Admin</span></h2>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <AiOutlineUser className="text-lg" />
                    </div>
                    <span className="text-sm font-semibold text-slate-600 mr-1">Admin Account</span>
                </div>

                <button 
                    onClick={handleLogout} 
                    className="flex items-center gap-2 text-slate-500 hover:text-red-600 transition-colors font-medium group"
                >
                    <AiOutlineLogout className="text-xl group-hover:scale-110 transition-transform" />
                    <span className="hidden xs:inline">Sign Out</span>
                </button>
            </div>
        </header>
    )
}

export default NavBar