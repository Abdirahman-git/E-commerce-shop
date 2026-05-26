import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"
import { BACKEND_URL } from "../config"
import toast from "react-hot-toast"

function UserLogin() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            console.log("Attempting login with:", { email })
            const response = await axios.post(`${BACKEND_URL}/api/user/login`, { email, password })
            
            if (response.data.success) {
                localStorage.setItem('userToken', response.data.token)
                localStorage.setItem('userData', JSON.stringify(response.data.user))
                toast.success("Welcome back!")
                navigate('/') 
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error("Login Error Detail:", error.response?.data || error.message)
            toast.error(error.response?.data?.message || "Invalid email or password")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Sign In</h1>
                    <p className="text-slate-500 font-medium">Access your account and start shopping.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">
                    <form onSubmit={onSubmitHandler} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Email Address</label>
                            <input 
                                onChange={(e) => setEmail(e.target.value)} 
                                value={email} 
                                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50 text-slate-900 placeholder:text-slate-400" 
                                type="email" 
                                placeholder="name@example.com" 
                                required 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Password</label>
                            <input 
                                onChange={(e) => setPassword(e.target.value)} 
                                value={password} 
                                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50 text-slate-900 placeholder:text-slate-400" 
                                type="password" 
                                placeholder="••••••••" 
                                required 
                            />
                        </div>
                        
                        <button 
                            disabled={loading}
                            className={`w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transform transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`} 
                            type="submit"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Signing in...
                                </>
                            ) : "Sign In"}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Don't have an account?{" "}
                            <Link to="/register" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                                Create one now
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-slate-400 text-sm">
                        &copy; {new Date().getFullYear()} E-suuq Store. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default UserLogin
