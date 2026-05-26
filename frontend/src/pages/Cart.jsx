import Header from "../components/Header";
import { useSelector, useDispatch } from "react-redux";
import { MdDelete } from "react-icons/md";
import { HiPlusCircle, HiMinusCircle } from "react-icons/hi";
import { removeItemFromCart, increment, decrement } from "../redux/reduce/cart";
import toast from 'react-hot-toast';
import PriceCart from "./PriceCart";
import { BACKEND_URL } from "../config";

function Cart() {
    const allitems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const handleRemove = (index) => {
        dispatch(removeItemFromCart(index));
        toast.error('Item removed');
    };

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <div className="max-w-6xl mx-auto px-4 py-10">
                {allitems.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-2xl font-semibold text-gray-500">Your cart is empty.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {allitems.map((data, index) => (
                            <div key={index} className="flex items-center justify-between border-b border-gray-200 pb-8 pt-4">
                                <div className="flex items-center gap-10">
                                    <img 
                                        className="w-32 h-32 object-contain rounded-xl" 
                                        src={data.image ? data.image : (data.images?.[0] ? `${BACKEND_URL}${data.images[0]}` : "https://placehold.co/100")} 
                                        alt={data.title} 
                                    />
                                    <div className="flex flex-col gap-1">
                                        <p className="text-xl font-medium text-gray-800">{data.title}</p>
                                        <p className="text-lg text-gray-600">price: ${data.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-20">
                                    <div className="flex items-center gap-4 text-2xl text-gray-700">
                                        <button onClick={() => dispatch(increment(index))} className="hover:text-indigo-600 transition-colors">
                                            <HiPlusCircle />
                                        </button>
                                        <span className="font-semibold w-6 text-center">{data.quantity}</span>
                                        <button onClick={() => dispatch(decrement(index))} className="hover:text-indigo-600 transition-colors">
                                            <HiMinusCircle />
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => handleRemove(index)} 
                                        className="text-red-500 hover:text-red-700 transition-colors text-3xl"
                                    >
                                        <MdDelete />
                                    </button>
                                </div>
                            </div>
                        ))}
                        <PriceCart />
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;