import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import Header from "../components/Header";
import { HiOutlineCube } from "react-icons/hi";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem("userToken");
            if (!token) return;

            // Using POST as per common backend pattern for protected data fetching with body if needed, 
            // but our backend getUserOrders is actually a POST route in orderRouter.js (as per my previous check)
            const res = await axios.post(`${BACKEND_URL}/api/order/userorders`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                setOrders(res.data.orders.reverse());
            }
        } catch (error) {
            console.error("Fetch Orders Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            <Header />
            <div className="max-w-6xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-10 border-b border-slate-200 pb-6">
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Order History</h1>
                    <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                        {orders.length} Orders
                    </span>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                ) : orders.length > 0 ? (
                    <div className="grid gap-8">
                        {orders.map((order, index) => (
                            <div key={index} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300">
                                <div className="p-8">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-6 border-b border-slate-50">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-indigo-50 p-4 rounded-2xl">
                                                <HiOutlineCube className="text-3xl text-indigo-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Order Number</p>
                                                <h3 className="text-lg font-mono font-bold text-slate-800">{order._id.slice(-10).toUpperCase()}</h3>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 md:flex gap-4 md:gap-12 w-full md:w-auto">
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                                                <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                                                    order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 
                                                    order.status === 'Processing' ? 'bg-blue-100 text-blue-600' : 
                                                    'bg-slate-200 text-slate-600'
                                                }`}>
                                                    ● {order.status}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                                                <p className="text-sm font-bold text-slate-700">{new Date(order.date).toLocaleDateString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total</p>
                                                <p className="text-lg font-black text-indigo-600">${order.totalPrice}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {order.orderItems.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-6 p-4 rounded-3xl bg-slate-50/50 border border-transparent hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300 group">
                                                <div className="w-20 h-20 rounded-2xl bg-white shadow-sm overflow-hidden flex-shrink-0 border border-slate-100">
                                                    <img 
                                                        src={item.image ? `${BACKEND_URL}${item.image}` : (item.images?.[0] ? `${BACKEND_URL}${item.images[0]}` : "")} 
                                                        alt={item.title} 
                                                        className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <p className="text-base font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">{item.title}</p>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">${item.price}</span>
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Qty: {item.quantity}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                        <p className="text-xl font-bold text-slate-400">You haven't placed any orders yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyOrders;