import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSearch, FaUser } from 'react-icons/fa';

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-gray-900 text-white shadow-md shadow-gray-500 p-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex">
            <Link to="/" className="text-2xl font-bold text-indigo-400 hover:text-indigo-300 transition">
              TECH SHOP
            </Link>
          </div>


          <nav className="hidden md:flex space-x-8 font-medium text-slate-300">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/shop" className="hover:text-white transition">Shop</Link>
            <Link to="/profile">Profile</Link>
          </nav>


          <div className="flex items-center space-x-5 text-slate-300">
           
            <Link to="/cart" aria-label="Cart" className="relative hover:text-white transition">
              <FaShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </Link>
            
            <Link to="/"className="hover:text-white transition">
              <FaUser size={18} />
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;