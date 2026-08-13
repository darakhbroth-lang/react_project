import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaGithub } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          

          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">TECH SHOP</h3>
            <p className="text-sm leading-relaxed max-w-sm">
              Your one-stop destination for quality products and effortless shopping.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/home" className="hover:text-indigo-400 transition">Home</Link></li>
              <li><Link to="/shop" className=" transition">Shop</Link></li>
              <li><Link to="/profile" className=" transition">Profile</Link></li>
              <li><Link to="/privacy" className=" transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-slate-800 p-2.5 rounded-full hover:bg-indigo-600 hover:text-white transition">
                <FaFacebookF size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-slate-800 p-2.5 rounded-full hover:bg-indigo-600 hover:text-white transition">
                <FaInstagram size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="bg-slate-800 p-2.5 rounded-full hover:bg-indigo-600 hover:text-white transition">
                <FaTwitter size={16} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="bg-slate-800 p-2.5 rounded-full hover:bg-indigo-600 hover:text-white transition">
                <FaGithub size={16} />
              </a>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} StoreName. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;