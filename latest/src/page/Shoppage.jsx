import React, { useState, useMemo } from 'react';
import { ProductData } from '../data/ProductData';
import ProductCard from '../comoonents/product/ProductCard';
import { FaSearch, FaSlidersH } from 'react-icons/fa';
import SideBar from '../comoonents/layout/SideBar';


function Shoppage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');


  const categories = useMemo(() => {
    const cats = ProductData.map((item) => item.category).filter(Boolean);
    return ['All', ...new Set(cats)];
  }, []);


  const filteredProducts = useMemo(() => {
    return ProductData.filter((product) => {
      const matchesSearch = (product.title || product.name || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'name') return (a.title || a.name).localeCompare(b.title || b.name);
      return 0; // default
    });
  }, [searchTerm, selectedCategory, sortBy]);

  return (
   <div className='gap-4'>
    <div className="min-h-screen bg-white flex gap-4">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            WELCOME TO BUY MY TECH PRODUCT
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Find the perfect products curated just for you. Filter by category or search below.
          </p>
        </div>


        <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700/80 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            

            <div className="relative w-full md:w-80">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition"
              />
            </div>


            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <FaSlidersH className="text-slate-400" /> Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition"
              >
                <option value="default">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

          </div>
          {categories.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>


        <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 px-1">
          <span>
            Showing <strong>{filteredProducts.length}</strong> of <strong>{ProductData.length}</strong> products
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (

          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-1">
              No products found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Try adjusting your search terms or filter preferences.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSortBy('default');
              }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 transition"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
    
   </div> 
  );
}

export default Shoppage;