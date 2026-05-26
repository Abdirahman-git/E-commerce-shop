import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

function PriceCart() {
   const totalQuantity = useSelector((state) => state.cart.totalQuantity);
   const totalPrice = useSelector((state) => state.cart.totalPrice);

   return (
      <div className="flex flex-col items-end gap-4 mt-8">
         <div className="w-64 border-b border-gray-300 pb-1 flex justify-between items-center">
            <span className="text-gray-700 font-medium">Total Quantity</span>
            <span className="font-bold text-lg">{totalQuantity}</span>
         </div>
         <div className="w-64 border-b border-gray-300 pb-1 flex justify-between items-center">
            <span className="text-gray-700 font-medium">Total Price</span>
            <span className="font-bold text-lg">${totalPrice}</span>
         </div>
         
         <Link 
            to="/checkout" 
            className="w-64 bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-all text-center shadow-md active:scale-95"
         >
            Place holder
         </Link>
      </div>
   )
}

export default PriceCart