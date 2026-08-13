import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaHome, 
  FaShoppingBag, 
  FaTags, 
  FaUser, 
  FaHeart, 
  FaCog, 
  FaSignOutAlt, 
  FaChevronLeft, 
  FaChevronRight 
} from 'react-icons/fa';

function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Main navigation items
  const mainNavLinks = [
    { name: 'Home', path: '/home', icon: FaHome },
    { name: 'Shop', path: '/shop', icon: FaShoppingBag },
    { name: 'Category', path: '/category', icon: FaTags },
  ];

  // User section links
  const userNavLinks = [
    { name: 'Profile', path: '/account', icon: FaUser },
    { name: 'Wishlist', path: '/wishlist', icon: FaHeart },
    { name: 'Settings', path: '/settings', icon: FaCog },
  ];

  return (
    <aside
      className={`relative min-h-screen bg-slate-900 text-slate-300 border-r border-slate-800 transition-all duration-300 ease-in-out flex flex-col justify-between p-4 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-9 bg-indigo-600 text-white p-1.5 rounded-full shadow-md hover:bg-indigo-500 transition"
        aria-label="Toggle Sidebar"
      >
        {isCollapsed ? <FaChevronRight size={12} /> : <FaChevronLeft size={12} />}
      </button>

      {/* Top Section */}
      <div className="space-y-8">
        
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white text-xl ">
            S
          </div>
          {!isCollapsed && (
            <span className="font-extrabold text-xl text-white tracking-tight truncate">
              StoreName
            </span>
          )}
        </div>

        {/* Main Navigation */}
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Menu
            </p>
          )}
          {mainNavLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </NavLink>
          ))}
        </div>

        {/* Account / User Section */}
        <div className="space-y-1 pt-4 border-t border-slate-800">
          {!isCollapsed && (
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Account
            </p>
          )}
          {userNavLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </NavLink>
          ))}
        </div>

      </div>

      {/* Bottom User Footer */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <button
          onClick={() => console.log('Logout clicked')}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-sm text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition"
        >
          <FaSignOutAlt size={18} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>

    </aside>
  );
}

export default SideBar;