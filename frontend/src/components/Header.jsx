import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiMenuAlt2, HiX, HiOutlineClipboardList } from "react-icons/hi";
import toast from "react-hot-toast";

function Header() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('userToken');
    setIsLoggedIn(!!token);
  }, [location]); // Re-check on every route change

  const isActive = (path) => location.pathname === path;
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    toast.success("Logged out successfully");
    navigate('/login');
    closeMenu();
  };

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-4xl font-extrabold tracking-tight text-indigo-900">
          E-suuq
        </Link>
        
        {/* Navigation */}
        <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
          <ul className="flex gap-12 font-semibold text-lg text-slate-600">
            <li>
              <Link to="/" className={isActive('/') ? 'text-indigo-600' : 'hover:text-indigo-600 transition-colors'}>Home</Link>
            </li>
            <li>
              <Link to="/about" className={isActive('/about') ? 'text-indigo-600' : 'hover:text-indigo-600 transition-colors'}>About us</Link>
            </li>
            <li>
              <Link to="/contact" className={isActive('/contact') ? 'text-indigo-600' : 'hover:text-indigo-600 transition-colors'}>Contact us</Link>
            </li>
          </ul>
        </nav>
 
        {/* Actions & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="px-8 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-all active:scale-95 border border-slate-200"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all active:scale-95 shadow-sm">
                  Sign in
                </Link>
                <Link to="/register" className="px-8 py-2.5 bg-indigo-500 text-white font-bold rounded-lg hover:bg-indigo-600 transition-all active:scale-95 shadow-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>
          
          {isLoggedIn && (
            <Link to="/orders" className="text-slate-800 hover:text-indigo-600 transition-colors p-2" title="My Orders">
              <HiOutlineClipboardList className="h-8 w-8" />
            </Link>
          )}

          <Link to="/cart" className="relative text-slate-800 hover:text-indigo-600 transition-colors p-2" onClick={closeMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {totalQuantity > 0 && (
              <span className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold ring-2 ring-white">
                {totalQuantity}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-800 hover:text-indigo-600 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <HiX className="h-8 w-8" /> : <HiMenuAlt2 className="h-8 w-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`lg:hidden fixed inset-x-0 top-20 bg-white border-b border-gray-100 shadow-2xl transition-all duration-300 ease-in-out transform z-40 ${
          isMenuOpen ? "translate-y-0 opacity-100 visible" : "-translate-y-4 opacity-0 invisible"
        }`}
      >
        <div className="px-4 pt-6 pb-8 space-y-6">
          <nav>
            <ul className="flex flex-col gap-4 font-bold text-xl text-slate-700">
              <li>
                <Link to="/" className={isActive('/') ? 'text-indigo-600' : 'hover:text-indigo-600'} onClick={closeMenu}>Home</Link>
              </li>
              <li>
                <Link to="/about" className={isActive('/about') ? 'text-indigo-600' : 'hover:text-indigo-600'} onClick={closeMenu}>About us</Link>
              </li>
              <li>
                <Link to="/contact" className={isActive('/contact') ? 'text-indigo-600' : 'hover:text-indigo-600'} onClick={closeMenu}>Contact us</Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="w-full px-8 py-3 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 active:scale-95 transition-all text-center border border-red-100"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="w-full px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 active:scale-95 transition-all text-center">
                  Sign in
                </Link>
                <Link to="/register" onClick={closeMenu} className="w-full px-8 py-3 bg-indigo-500 text-white font-bold rounded-lg hover:bg-indigo-600 active:scale-95 transition-all text-center">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;