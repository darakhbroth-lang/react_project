import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../../assets/hero.png';
import { ProductData } from '../../data/ProductData';
import ProductCard from '../product/ProductCard';
import { FaShippingFast, FaShieldAlt, FaHeadset, FaArrowRight } from 'react-icons/fa';

function Homesection() {

  const featuredProducts = ProductData.slice(0, 2);

  return (
    <div className="space-y-16 py-8" >
      
      {/* 1. HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 rounded-2xl shadow-md shadow-gray-500"style={{backgroundImage:'url(https://i.pinimg.com/1200x/24/c4/3a/24c43a098c58f43287de2f1e4dcdc090.jpg)', objectFit:'cover'}}>
        <div className=" from-indigo-900 via-slate-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
          
          {/* Content Left */}
          <div className="flex-1 space-y-6 text-center lg:text-left z-10">
            <span className="inline-block px-4 py-1.5 bg-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider rounded-full border border-indigo-500/30">
              New Season Arrivals
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Discover Products <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text from-indigo-400 to-pink-400">
                You'll Fall In Love With
              </span>
            </h1>
            <p className="text-slate-300 max-w-lg text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
              Upgrade your lifestyle with our premium catalog. Unbeatable quality, exceptional prices, and instant shipping straight to your door.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-indigo-600/30 transition active:scale-95"
              >
                Shop Now <FaArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VALUE PROPOSITION / FEATURES */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center space-x-4 shadow-sm">
            <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-2xl">
              <FaShippingFast size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Fast & Free Shipping</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">On all orders over $50</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center space-x-4 shadow-sm">
            <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-2xl">
              <FaShieldAlt size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Secure Checkout</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">100% encrypted payment</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center space-x-4 shadow-sm">
            <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-2xl">
              <FaHeadset size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">24/7 Support</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Dedicated customer service</p>
            </div>
          </div>

        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Trending Items
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Featured Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition"
          >
            View All Products <FaArrowRight size={12} />
          </Link>
        </div>

        {/* Render products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>z
      </section>

    </div>
  );
}

export default Homesection;