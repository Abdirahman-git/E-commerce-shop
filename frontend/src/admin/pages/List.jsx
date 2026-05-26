import { useState, useEffect } from "react";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import { MdDelete, MdSystemUpdateAlt } from "react-icons/md";
import toast from "react-hot-toast";

import { NavLink, useNavigate } from "react-router-dom";

const List = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/api/product/getAllProduct`);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        toast.error("Failed to fetch products");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const token = localStorage.getItem("adminToken");
        const response = await axios.delete(`${BACKEND_URL}/api/product/deleteProduct/${id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (response.data.success) {
          toast.success("Product deleted successfully");
          fetchProducts();
        } else {
          toast.error(response.data.message || "Failed to delete product");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error deleting product");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden font-sans">
      <div className="p-8 border-b border-gray-50 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Product List</h2>
        <span className="bg-indigo-50 text-indigo-700 px-4 py-1 rounded-full text-sm font-semibold">
          {products.length} Products
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider">Image</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider text-center">Stock</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider text-center">Delete</th>
              <th className="px-8 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider text-center">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.length > 0 ? (
              products.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                      <img
                        src={`${BACKEND_URL}${item.images?.[0]}`}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className="font-semibold text-gray-800 capitalize">{item.title || "No Name"}</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className="font-bold text-indigo-600">${item.price}</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-bold uppercase tracking-wide">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-center">
                    <span className={`font-bold ${item.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.stock || 0}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-center">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete Product"
                    >
                      <MdDelete className="text-2xl" />
                    </button>
                  </td>
                  <td className="px-8 py-4 text-center">
                    <button
                      onClick={() => navigate(`/admin/update/${item._id}`)}
                      className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-all"
                      title="Update Product"
                    >
                      <MdSystemUpdateAlt className="text-2xl" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-8 py-20 text-center text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl">📦</div>
                    <p className="font-medium">No products found.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default List;
