import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import toast from "react-hot-toast";
import { FiPackage, FiUser, FiMapPin, FiCalendar, FiTruck, FiPhone, FiInfo } from "react-icons/fi";

const Orderlist = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAllOrders = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            if (!token) return;

            const response = await axios.post(`${BACKEND_URL}/api/order/list`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setOrders(response.data.orders.reverse());
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    const statusHandler = async (event, orderId) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.post(`${BACKEND_URL}/api/order/status`, {
                orderId,
                status: event.target.value
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                toast.success("Status Updated");
                await fetchAllOrders();
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to update status");
        }
    };

    useEffect(() => {
        fetchAllOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Delivered': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'Cancelled': return 'bg-rose-100 text-rose-700 border-rose-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Order Management</h2>
                    <p className="text-gray-500 mt-1">Manage and track all customer orders from here.</p>
                </div>
                <div className="bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                    <span className="text-indigo-700 font-semibold flex items-center gap-2">
                        <FiPackage /> {orders.length} Total Orders
                    </span>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-500 font-medium">Loading orders...</p>
                </div>
            ) : orders.length > 0 ? (
                <div className="grid gap-6">
                    {orders.map((order, index) => (
                        <div 
                            key={index} 
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
                        >
                            {/* Card Header: Status & ID */}
                            <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </div>
                                    <span className="text-gray-400 text-sm font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 text-sm">
                                    <FiCalendar className="text-indigo-500" />
                                    {new Date(order.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Column 1: Customer Details */}
                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Customer Information</h4>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                                                        <FiUser size={14} />
                                                    </div>
                                                    <span className="font-semibold text-gray-800">{order.shippingAddress.address.split(' ')[0]}</span>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                                                        <FiMapPin size={14} />
                                                    </div>
                                                    <div className="text-sm text-gray-600 leading-relaxed">
                                                        {order.shippingAddress.address}, {order.shippingAddress.city}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                                                        <FiPhone size={14} />
                                                    </div>
                                                    <span className="text-sm text-gray-600">{order.shippingAddress.phone}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-gray-50">
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Update Status</h4>
                                            <div className="relative group">
                                                <select 
                                                    onChange={(e) => statusHandler(e, order._id)} 
                                                    value={order.status}
                                                    className="w-full bg-white border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl appearance-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all cursor-pointer font-medium"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Processing">Processing</option>
                                                    <option value="Delivered">Delivered</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-indigo-500 transition-colors">
                                                    <FiTruck size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Column 2: Order Items */}
                                    <div className="lg:col-span-2">
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Order Items</h4>
                                        <div className="bg-gray-50/50 rounded-2xl p-4 space-y-4">
                                            {order.orderItems.map((item, idx) => (
                                                <div key={idx} className="flex gap-4 items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm transition-transform hover:scale-[1.01]">
                                                    <div className="w-16 h-16 bg-white rounded-lg border border-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                                                        <img 
                                                            src={`${BACKEND_URL}${item.image}`} 
                                                            alt={item.title} 
                                                            className="w-full h-full object-contain p-1"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-bold text-gray-800 truncate">{item.title}</p>
                                                        <div className="flex items-center gap-4 mt-1">
                                                            <span className="text-xs font-medium px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">Qty: {item.quantity}</span>
                                                            <span className="text-sm font-semibold text-indigo-600">${item.price}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            
                                            {/* Summary Line */}
                                            <div className="pt-4 mt-2 border-t border-gray-100 flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-gray-400 text-sm">
                                                    <FiInfo size={14} />
                                                    <span>Payment: Cash on Delivery</span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-gray-500 text-sm font-medium">Total Amount</span>
                                                    <p className="text-2xl font-black text-indigo-600 leading-tight">${order.totalPrice}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FiPackage className="text-gray-300" size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">No orders yet</h3>
                    <p className="text-gray-500 mt-2">When customers start ordering, they will appear here.</p>
                </div>
            )}
        </div>
    );
};

export default Orderlist;

