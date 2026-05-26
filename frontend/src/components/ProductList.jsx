import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addItemToCart } from "../redux/reduce/cart";
import toast from 'react-hot-toast';
import { BACKEND_URL } from "../config";
import { FiShoppingCart, FiEye, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

function ProductList({ _id, images, title, price, stock }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (stock <= 0) return;
    dispatch(addItemToCart({ _id, images, title, price, stock }));
    toast.success(`${title} added!`);
  };

  return (
    <div className="group relative bg-white rounded-[2.5rem] p-4 border border-gray-100 hover:border-indigo-100 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] flex flex-col h-full overflow-hidden">
      {/* Image Container */}
      <Link to={`/product/${_id}`} className="relative block mb-5 bg-slate-50 rounded-[2rem] overflow-hidden aspect-square flex items-center justify-center group-hover:bg-indigo-50/30 transition-colors duration-500">
        <img 
          className="w-[85%] h-[85%] object-contain transition-transform duration-700 ease-out group-hover:scale-110" 
          src={images?.[0] ? `${BACKEND_URL}${images[0]}` : "https://placehold.co/400"} 
          alt={title} 
        />
        
        {/* Quick Action Overlays */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             <FiEye size={20} />
          </div>
        </div>

        {stock <= 0 && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="bg-red-100 text-red-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-red-200">Sold Out</span>
          </div>
        )}
      </Link>
      
      <div className="flex flex-col flex-1 px-2 pb-2">
        {/* Row 1: Stock Badge */}
        <div className="mb-3">
          {stock > 0 ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
              <FiCheckCircle size={10} /> In Stock
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
              <FiAlertCircle size={10} /> Out of Stock
            </span>
          )}
        </div>

        {/* Row 2: Title */}
        <Link to={`/product/${_id}`}>
          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-4 line-clamp-2 hover:text-indigo-600 transition-colors capitalize">
            {title}
          </h3>
        </Link>

        {/* Row 3: Price and Button */}
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Price</span>
            <p className="font-black text-gray-900 text-2xl tracking-tighter">${price}</p>
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={stock <= 0}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 transform active:scale-90 ${
              stock > 0 
                ? "bg-indigo-600 text-white hover:bg-black shadow-lg shadow-indigo-100 hover:shadow-black/20" 
                : "bg-slate-100 text-slate-300 cursor-not-allowed"
            }`}
            title="Add to cart"
          >
            <FiShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductList;

