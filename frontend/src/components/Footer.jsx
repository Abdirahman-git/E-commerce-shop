import React from "react";
import { Link } from "react-router-dom";
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="text-4xl font-black text-indigo-900 tracking-tighter">
              E-suuq
            </Link>
            <p className="text-gray-500 leading-relaxed font-medium">
              Elevating modest fashion since 2020. We bring you the finest Abayas and 
              contemporary modest wear with a focus on quality and timeless elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all">
                <FiFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6 uppercase tracking-widest text-sm">Shop</h4>
            <ul className="space-y-4 font-medium text-gray-500">
              <li><Link to="/products" className="hover:text-indigo-600 transition-colors">All Products</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 transition-colors">New Arrivals</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 transition-colors">Best Sellers</Link></li>
              <li><Link to="/products" className="hover:text-indigo-600 transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6 uppercase tracking-widest text-sm">Support</h4>
            <ul className="space-y-4 font-medium text-gray-500">
              <li><Link to="/about" className="hover:text-indigo-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-indigo-600 transition-colors">Shipping Policy</Link></li>
              <li><Link to="#" className="hover:text-indigo-600 transition-colors">Returns & Exchanges</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 font-medium text-gray-500">
              <li className="flex items-center gap-3">
                <FiMail className="text-indigo-600" />
                <span>info@e-suuq.so</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-indigo-600" />
                <span>+252 61 XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMapPin className="text-indigo-600" />
                <span>Mogadishu, Somalia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm font-medium">
          <p>© 2026 E-suuq Modest Fashion. Crafted with ❤️ for elegant women.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-gray-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
