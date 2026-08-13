import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCart from '../hooks/useCart';
import Button from '../comoonents/ui/Button';
import { formatCurrency } from '../utils/formatCurrency';
import { FaTrash, FaPlus, FaMinus, FaArrowRight, FaShoppingBag } from 'react-icons/fa';

function CardPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartItems?.length > 0 ? 15 : 0;
  const grandTotal = totalPrice + shipping;

  // Empty Cart State
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <FaShoppingBag size={32} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md text-sm sm:text-base">
          Looks like you haven't added anything to your cart yet. Explore our product collection to find something you love!
        </p>
        <Button onClick={() => navigate('/shop')}>
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Shopping Cart ({cartItems.length})
        </h1>
        <button
          onClick={clearCart}
          className="text-xs sm:text-sm font-semibold text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 transition cursor-pointer"
        >
          Clear All Items
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => {
            const itemPrice = Number(item.price) || 0;
            const itemTotal = itemPrice * item.quantity;

            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm gap-4 transition hover:border-slate-300 dark:hover:border-slate-600"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.image || item.images?.[0]}
                    alt={item.title || item.name}
                    className="w-20 h-20 object-contain rounded-xl bg-slate-50 dark:bg-slate-900 p-2 border border-slate-100 dark:border-slate-700 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
                      {item.title || item.name}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm mt-1">
                      {formatCurrency(itemPrice)}
                    </p>
                  </div>
                </div>

                {/* Controls & Subtotal */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700">
                  {/* Quantity Adjustment */}
                  <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2.5 text-slate-500 hover:text-slate-900 dark:hover:text-white transition hover:bg-slate-200/50 dark:hover:bg-slate-800"
                      aria-label="Decrease quantity"
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800 dark:text-slate-200">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2.5 text-slate-500 hover:text-slate-900 dark:hover:text-white transition hover:bg-slate-200/50 dark:hover:bg-slate-800"
                      aria-label="Increase quantity"
                    >
                      <FaPlus size={10} />
                    </button>
                  </div>

                  {/* Line Total */}
                  <p className="font-extrabold text-slate-900 dark:text-white text-sm w-20 text-right">
                    {formatCurrency(itemTotal)}
                  </p>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-rose-500 transition p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    aria-label="Remove item"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 h-fit space-y-6 shadow-sm sticky top-24">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Order Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatCurrency(totalPrice)}
              </span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Estimated Shipping</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatCurrency(shipping)}
              </span>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-3 flex justify-between text-base font-extrabold text-slate-900 dark:text-white">
              <span>Total</span>
              <span className="text-indigo-600 dark:text-indigo-400">
                {formatCurrency(grandTotal)}
              </span>
            </div>
          </div>

          <Button className="w-full" icon={FaArrowRight} onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </Button>

          <Link
            to="/shop"
            className="block text-center text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            Or Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CardPage;