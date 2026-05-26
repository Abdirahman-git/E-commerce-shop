import { useState, useEffect } from "react";
import axios from "axios";
import ProductList from "./ProductList";
import { BACKEND_URL } from "../config";
import { FaSearch } from "react-icons/fa";

function Product() {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const colorMap = {
    "Black": "#1a1a1a",
    "Gray": "#9ca3af",
    "White": "#ffffff",
    "Blue": "#3b82f6"
  };

  useEffect(() => {
    const getAllData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${BACKEND_URL}/api/product/getAllProduct`);
        if (response.data.success) {
          setData(response.data.data || []);
        } else {
          setError(response.data.message || "Failed to fetch products.");
        }
      } catch (err) {
        console.error(err);
        setError("Unable to connect to the server. Please ensure the backend is running.");
      } finally {
        setLoading(false);
      }
    };
    getAllData();
  }, []);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSelectedCategories([...selectedCategories, value]);
    } else {
      setSelectedCategories(selectedCategories.filter((cat) => cat !== value));
    }
  };

  const handleColorChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setSelectedColors([...selectedColors, value]);
    } else {
      setSelectedColors(selectedColors.filter((col) => col !== value));
    }
  };

  const filteredData = data.filter((item) => {
    const matchesSearch = (item.title || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.category);
    
    // Check if any of the product colors match selected colors
    const matchesColor = selectedColors.length === 0 || (item.color && item.color.some(col => selectedColors.includes(col)));
    
    return matchesSearch && matchesCategory && matchesColor;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortType === "lowToHigh") {
      return a.price - b.price;
    } else if (sortType === "highToLow") {
      return b.price - a.price;
    }
    return 0; // Default: relevant
  });

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen">
      {/* Cool Search Bar */}
      <div className="mb-16 max-w-3xl mx-auto px-4">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full blur opacity-10 group-focus-within:opacity-20 transition duration-1000 group-focus-within:duration-200"></div>
          <div className="relative flex items-center bg-white rounded-full border border-slate-100 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] focus-within:shadow-xl focus-within:border-indigo-500/50 transition-all duration-500">
            <input
              type="text"
              placeholder="Search for Abayas, bags, or shoes..."
              className="w-full px-10 py-5 focus:outline-none bg-transparent text-slate-700 placeholder:text-slate-400 font-medium text-lg"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="pr-8 text-indigo-600">
              <FaSearch size={24} className="group-focus-within:scale-110 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* High-End Sidebar Filter */}
        <aside className="w-full lg:w-80 space-y-12 flex-shrink-0">
          {/* Category Section */}
          <div className="bg-white/50 backdrop-blur-xl rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] mb-8 px-2 flex items-center justify-between">
              Categories
              <span className="w-10 h-[1px] bg-slate-200"></span>
            </h3>
            <div className="space-y-2">
              {["abaya", "bag", "jeans", "shoes", "glasses", "shirt"].map((cat) => (
                <label key={cat} className="flex items-center gap-4 cursor-pointer group p-3.5 rounded-2xl hover:bg-indigo-50/50 transition-all duration-300">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      value={cat} 
                      onChange={handleCategoryChange}
                      className="peer w-6 h-6 opacity-0 absolute cursor-pointer z-10"
                    />
                    <div className="w-6 h-6 border-2 border-slate-200 rounded-lg peer-checked:bg-indigo-600 peer-checked:border-indigo-600 peer-checked:scale-110 transition-all duration-300"></div>
                    <svg className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-all duration-300 scale-50 peer-checked:scale-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-600 text-lg font-bold group-hover:text-indigo-600 transition-colors capitalize tracking-tight">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Color Palette Section */}
          <div className="bg-white/50 backdrop-blur-xl rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] mb-8 px-2 flex items-center justify-between">
              Color Palette
              <span className="w-10 h-[1px] bg-slate-200"></span>
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {Object.keys(colorMap).map((color) => (
                <label key={color} className="flex items-center gap-4 cursor-pointer group p-3.5 rounded-2xl hover:bg-indigo-50/50 transition-all duration-300">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      value={color} 
                      onChange={handleColorChange}
                      className="peer w-6 h-6 opacity-0 absolute cursor-pointer z-10"
                    />
                    <div className="w-6 h-6 border-2 border-slate-200 rounded-lg peer-checked:bg-indigo-600 peer-checked:border-indigo-600 peer-checked:scale-110 transition-all duration-300"></div>
                    <svg className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-all duration-300 scale-50 peer-checked:scale-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-5 h-5 rounded-full border border-slate-100 shadow-sm group-hover:scale-125 transition-transform duration-300" 
                      style={{ backgroundColor: colorMap[color] }}
                    />
                    <span className="text-slate-600 text-lg font-bold group-hover:text-indigo-600 transition-colors tracking-tight">
                      {color}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </aside>


        {/* Main Content */}
        <div className="flex-1">
          {/* Refined Sort Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">OUR COLLECTION</h2>
              <p className="text-slate-400 font-bold tracking-widest text-xs mt-1 uppercase">Showing {sortedData.length} items</p>
            </div>
            
            <div className="relative group">
               <select 
                className="appearance-none bg-white border border-slate-100 px-8 py-4 pr-12 rounded-2xl font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all cursor-pointer shadow-sm hover:shadow-md"
                onChange={(e) => setSortType(e.target.value)}
                value={sortType}
              >
                <option value="relevant">Sort by: Relevant</option>
                <option value="lowToHigh">Sort by: Price (Low to High)</option>
                <option value="highToLow">Sort by: Price (High to Low)</option>
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12 tracking-tight">Products</h2>

          {loading ? (
            <div className="text-center py-20 text-gray-500 font-bold italic animate-pulse">Loading...</div>
          ) : error ? (
            <div className="py-20 text-center bg-red-50 border border-red-100 rounded-2xl mx-auto max-w-2xl">
              <div className="text-4xl mb-4">🔌</div>
              <h3 className="text-xl font-bold text-red-800 mb-2">Connection Error</h3>
              <p className="text-red-600 mb-6">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
              >
                Retry Connection
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {sortedData.length > 0 ? (
                sortedData.map((item) => <ProductList key={item._id} {...item} />)
              ) : (
                <div className="col-span-full py-20 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                  <div className="text-5xl mb-4">🔍</div>
                  <p className="text-xl font-medium">No products match your filters.</p>
                  <button 
                    onClick={() => { setSelectedCategories([]); setSelectedColors([]); setSortType("relevant"); }}
                    className="mt-4 text-indigo-600 font-bold hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;


