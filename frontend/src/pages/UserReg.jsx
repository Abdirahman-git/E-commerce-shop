import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"
import { BACKEND_URL } from "../config"
import toast from "react-hot-toast"

function UserReg() {
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const response = await axios.post(`${BACKEND_URL}/api/user/register`, { name, email, password })
            
            if (response.data.success) {
                toast.success("Account created! Please sign in.")
                navigate('/login') 
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error("Registration Error Detail:", error.response?.data || error.message)
            toast.error(error.response?.data?.message || "Registration failed. Try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Create Account</h1>
                    <p className="text-slate-500 font-medium">Join our community and start shopping.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">
                    <form onSubmit={onSubmitHandler} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Full Name</label>
                            <input 
                                onChange={(e) => setName(e.target.value)} 
                                value={name} 
                                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50 text-slate-900 placeholder:text-slate-400" 
                                type="text" 
                                placeholder="John Doe" 
                                required 
                            />
                        </div>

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
                                placeholder="Min. 8 characters" 
                                required 
                                minLength={8}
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
                                    Creating account...
                                </>
                            ) : "Create Account"}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Already have an account?{" "}
                            <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-8 text-center px-4">
                    <p className="text-slate-400 text-xs">
                        By signing up, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default UserReg
