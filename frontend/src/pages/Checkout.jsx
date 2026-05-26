import PriceCart from "./PriceCart"
import { useSelector, useDispatch } from "react-redux"
import { useState } from "react"
import { BACKEND_URL } from "../config"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { clearCart } from "../redux/reduce/cart"
import toast from "react-hot-toast"

function Checkout() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { items, totalPrice } = useSelector((state) => state.cart)

    const [formData, setFormData] = useState({
        address: '',
        city: '',
        phone: ''
    })

    const onChangeHandler = (e) => {
        const name = e.target.name
        const value = e.target.value
        setFormData(data => ({ ...data, [name]: value }))
    }

    const [loading, setLoading] = useState(false)

    const handleBuyNow = async (e) => {
        e.preventDefault()
        
        if (items.length === 0) {
            return toast.error("Your cart is empty")
        }

        if (!formData.address || !formData.city || !formData.phone) {
            return toast.error("Please fill all fields")
        }

        try {
            setLoading(true)
            const token = localStorage.getItem('userToken')
            if (!token) {
                toast.error("Please login to place an order")
                return navigate('/login')
            }

            const orderData = {
                orderItems: items.map((item) => ({
                    product: item._id,
                    title: item.title,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.images[0]
                })),
                totalPrice: totalPrice,
                shippingAddress: formData
            }

            const response = await axios.post(`${BACKEND_URL}/api/order/place`, orderData, {
                headers: { Authorization: `Bearer ${token}` }
            })

            if (response.data.success) {
                dispatch(clearCart())
                toast.success(response.data.message)
                navigate('/') 
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.response?.data?.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-white py-12 px-4 flex flex-col items-center">
            <div className="w-full max-w-lg mt-10">
                <div className="flex flex-col items-center gap-6">
                    <h2 className="text-xl font-medium text-gray-800">Shippin address</h2>
                    
                    <div className="w-full flex flex-col gap-4">
                        <input 
                            name='address'
                            onChange={onChangeHandler}
                            value={formData.address}
                            className="w-full px-4 py-3 border-2 border-gray-800 rounded-md outline-none text-gray-700" 
                            type="text" 
                            placeholder="address" 
                        />
                        <input 
                            name='city'
                            onChange={onChangeHandler}
                            value={formData.city}
                            className="w-full px-4 py-3 border-2 border-gray-800 rounded-md outline-none text-gray-700" 
                            type="text" 
                            placeholder="City" 
                        />
                        <input 
                            name='phone'
                            onChange={onChangeHandler}
                            value={formData.phone}
                            className="w-full px-4 py-3 border-2 border-gray-800 rounded-md outline-none text-gray-700" 
                            type="text" 
                            placeholder="Phone" 
                        />
                    </div>

                    <button 
                        onClick={handleBuyNow}
                        disabled={loading}
                        className="bg-indigo-500 text-white px-12 py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-all shadow-lg active:scale-95 disabled:opacity-50"
                    >
                        {loading ? "Processing..." : "Buy now"}
                    </button>
                </div>
            </div>

            <div className="w-full max-w-6xl mt-20 flex justify-end px-4">
                <PriceCart />
            </div>
        </div>
    )
}

export default Checkout