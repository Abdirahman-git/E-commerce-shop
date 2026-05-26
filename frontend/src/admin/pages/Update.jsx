import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import toast from "react-hot-toast";
import upload_area from "../../assets/upload.jpg";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [images, setImages] = useState([null, null, null, null]);
  const [existingImages, setExistingImages] = useState([]);
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("abaya");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/product/getSingleProduct/${id}`);
        if (response.data.success) {
          const product = response.data.data;
          setName(product.title);
          setPrice(product.price);
          setCategory(product.category);
          setStock(product.stock);
          setDescription(product.description);
          setColor(Array.isArray(product.color) ? product.color.join(", ") : product.color || "");
          setSize(Array.isArray(product.size) ? product.size.join(", ") : product.size || "");
          setExistingImages(product.images || []);
        } else {
          toast.error("Failed to fetch product details");
          navigate("/admin/list");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching product");
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleImageChange = (index, file) => {
    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name || !price || !category) {
      return toast.error("Please fill in the required fields");
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", name);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("stock", stock);
      formData.append("description", description);
      
      // Handle color and size as arrays
      if (color) color.split(",").forEach(c => formData.append("color", c.trim()));
      if (size) size.split(",").forEach(s => formData.append("size", s.trim()));

      // Only append new images if they are selected
      const filteredNewImages = images.filter(img => img !== null);
      if (filteredNewImages.length > 0) {
        filteredNewImages.forEach(img => {
          formData.append("images", img);
        });
      }

      const token = localStorage.getItem("adminToken");
      const response = await axios.post(`${BACKEND_URL}/api/product/updateProduct/${id}`, formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.data.success) {
        toast.success("Product updated successfully!");
        navigate("/admin/list");
      } else {
        toast.error(response.data.message || "Failed to update product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm font-sans">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 tracking-tight">Update Product</h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Upload Section */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-4 uppercase tracking-wider">Update Images (Optional)</p>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {images.map((img, index) => (
              <label key={index} className="flex flex-col items-center cursor-pointer group">
                <div className="w-24 h-24 sm:w-32 sm:h-32 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center bg-gray-50 group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all overflow-hidden relative">
                  <img 
                    src={img ? URL.createObjectURL(img) : (existingImages[index] ? `${BACKEND_URL}${existingImages[index]}` : upload_area)} 
                    alt="upload" 
                    className={(img || existingImages[index]) ? "w-full h-full object-cover" : "w-12 h-12 opacity-40"}
                  />
                  <input 
                    type="file" 
                    hidden 
                    onChange={(e) => handleImageChange(index, e.target.files[0])} 
                  />
                </div>
                <span className="text-[10px] text-gray-500 mt-2 font-medium">IMAGE {index + 1}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2 italic">Leave empty to keep existing images.</p>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 col-span-full lg:col-span-1">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Product Name</label>
            <input
              type="text"
              placeholder="e.g. Classic Indigo Tee"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
            >
              <option value="abaya">Abaya</option>
              <option value="bag">Bag</option>
              <option value="jeans">Jeans</option>
              <option value="shoes">Shoes</option>
              <option value="glasses">Glasses</option>
              <option value="shirt">Shirt</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Product Color</label>
            <input
              type="text"
              placeholder="e.g. Black, Gray, White"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Product Size</label>
            <input
              type="text"
              placeholder="e.g. M, L, XL"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Product Stock</label>
            <input
              type="number"
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Price ($)</label>
            <input
              type="number"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">Product Description</label>
          <textarea
            rows="4"
            placeholder="Write a compelling description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all resize-none placeholder:text-gray-400"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="pt-4 flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 sm:flex-none px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-100 ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {loading ? "Updating..." : "Update Product"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/list")}
            className="flex-1 sm:flex-none px-10 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
