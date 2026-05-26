import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";

function RelatedProducts({ productId, category }) {
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/api/product/getRelated/${category}?exclude=${productId}`
        );
        if (response.data.success) {
          setRelated(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching related products:", err);
      }
    };
    if (category) fetchRelated();
  }, [category, productId]);

  if (!related.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-gray-100">
      <h2 className="text-xl font-bold mb-8 text-gray-900 uppercase tracking-widest">Related Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {related.map((item) => (
          <Link
            key={item._id}
            to={`/product/${item._id}`}
            onClick={() => window.scrollTo(0, 0)}
            className="group block"
          >
            <div className="w-full aspect-[4/5] overflow-hidden bg-gray-50 rounded-md mb-3">
              <img
                src={item.images?.[0] ? `${BACKEND_URL}${item.images[0]}` : "https://placehold.co/400x500"}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="text-left px-1">
               <h3 className="text-sm font-bold text-gray-800 line-clamp-1 uppercase">{item.title}</h3>
               <p className="text-gray-500 mt-1 font-bold">${item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default RelatedProducts;
