import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";
import Header from "../components/Header";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../redux/reduce/cart";
import toast from 'react-hot-toast';
import { FaArrowLeft } from "react-icons/fa";
import RelatedProducts from "./RelatedProducts";

function Singleproduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/product/getSingleProduct/${id}`);
        if (response.data.success) {
          setProduct(response.data.data);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Error fetching product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    dispatch(addItemToCart({ ...product, quantity: 1 }));
    toast.success('add item to cart successfully');
    navigate('/cart');
  };

  if (loading) return <div><Header /><div className="text-center mt-20 text-gray-400">Loading...</div></div>;
  if (error || !product) return <div><Header /><div className="text-center mt-20 text-red-500 font-bold">{error || "Product not found!"}</div></div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      <Header />
      <div className="max-w-7xl mx-auto mt-14 px-4 sm:px-6 lg:px-8">
        
        {/* Back link */}
        <Link to="/products" className="inline-flex items-center text-gray-400 hover:text-black mb-12 font-medium text-sm transition-colors">
          <FaArrowLeft className="mr-2" /> Back to Products
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Thumbnails */}
          <div className="lg:col-span-1 order-2 lg:order-1 flex lg:flex-col gap-4 overflow-y-auto">
            {product.images?.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-20 md:w-24 md:h-28 overflow-hidden transition-all flex-shrink-0 ${selectedImage === idx ? "opacity-100 ring-2 ring-indigo-500" : "opacity-60 hover:opacity-100"}`}
              >
                <img src={`${BACKEND_URL}${img}`} alt={`thumb ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Column 2: Main Image */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="bg-white rounded-lg overflow-hidden ring-1 ring-gray-100">
              <img 
                src={product.images?.[selectedImage] ? `${BACKEND_URL}${product.images[selectedImage]}` : "https://placehold.co/800"} 
                alt={product.title} 
                className="w-full h-auto object-contain max-h-[750px]" 
              />
            </div>
          </div>

          {/* Column 3: Details */}
          <div className="lg:col-span-5 order-3 flex flex-col gap-10 lg:pl-10">
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Product name:</h2>
                <p className="text-gray-600 text-xl font-medium">{product.title}</p>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Description:</h2>
                <p className="text-gray-600 text-xl leading-relaxed">{product.description || "quality product"}</p>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Colors:</h2>
                <p className="text-gray-600 text-xl font-medium">{product.color?.join(', ') || 'Blue'}</p>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Price:</h2>
                <p className="text-gray-600 text-xl font-medium">{product.price}</p>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">Sizes:</h2>
                <div className="flex flex-wrap gap-2">
                  {product.size?.map((s, i) => (
                    <span key={i} className="bg-gray-300 px-6 py-1.5 rounded-lg text-sm font-bold text-gray-700">{s}</span>
                  )) || <span className="text-gray-600">One Size</span>}
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Stock:</h2>
                <p className="text-gray-600 text-xl font-medium">{product.stock}</p>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`w-fit py-3.5 px-16 font-bold text-lg rounded-xl shadow-md transition-all active:scale-95 ${product.stock > 0 ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
              >
                {product.stock > 0 ? "Add to cart" : "Out of Stock"}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products Section (Large Image Feed) */}
        <RelatedProducts productId={product._id} category={product.category} />
      </div>
    </div>
  );
}

export default Singleproduct;
