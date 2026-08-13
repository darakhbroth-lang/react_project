import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductData } from "../../data/ProductData";
import useCart from "../../hooks/useCart"; // <--- Imported Cart Hook
import { 
  FaArrowLeft, 
  FaShoppingCart, 
  FaStar, 
  FaPlus, 
  FaMinus, 
  FaCheck,
  FaExclamationTriangle,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaSearchPlus
} from "react-icons/fa";

// Fast Map lookup
const productMap = new Map(ProductData.map((item) => [Number(item.id), item]));

function useProduct(idParam) {
  return useMemo(() => {
    const parsedId = Number(idParam);
    if (!idParam || Number.isNaN(parsedId)) {
      return { product: null, error: "Invalid product ID provided." };
    }
    const found = productMap.get(parsedId);
    if (!found) {
      return { product: null, error: "Product not found." };
    }
    return { product: found, error: null };
  }, [idParam]);
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Cart Hook Context
  const { addToCart } = useCart();

  const { product, error } = useProduct(id);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  // Modal / Lightbox State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Gallery Array Fallback
  const galleryImages = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images;
    }
    return [product.image, product.image, product.image, product.image].filter(Boolean);
  }, [product]);


  const handlePrevImage = useCallback(() => {
    setSelectedImage((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  }, [galleryImages.length]);

  const handleNextImage = useCallback(() => {
    setSelectedImage((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  }, [galleryImages.length]);


  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;
      if (e.key === "Escape") setIsModalOpen(false);
      if (e.key === "ArrowLeft") handlePrevImage();
      if (e.key === "ArrowRight") handleNextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, handlePrevImage, handleNextImage]);


  const handleAddToCart = () => {
    if (!product) return;


    addToCart(product, quantity);


    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 1800);
  };

  if (error) {
    return (
      <div className=" flex flex-col items-center justify-center px-4 text-center">
        <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <FaExclamationTriangle size={28} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">{error}</h2>
        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition shadow-md"
        >
          <FaArrowLeft /> Browse Products
        </button>
      </div>
    );
  }

  const activeImage = galleryImages[selectedImage] || product.image;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Top Back Navigation */}
      <nav>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to results
        </button>
      </nav>

      {/* Main Top Grid */}
      <main className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* CLICKABLE MAIN IMAGE */}
        <section className="relative group bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-200/60 dark:border-slate-800 flex items-center justify-center min-h-[400px]">
          <img
            src={activeImage}
            alt={product.title || product.name || "Product image"}
            onClick={() => setIsModalOpen(true)}
            className=" w-auto object-contain cursor-zoom-in hover:scale-105 transition-transform duration-500 ease-out drop-shadow-md"
          />

          {/* Hover Hint Overlay */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute bottom-4 right-4 bg-slate-900/75 hover:bg-slate-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg backdrop-blur-sm"
            aria-label="Click to enlarge"
          >
            <FaSearchPlus size={16} />
          </button>
        </section>

        {/* Product Details Section */}
        <section className="flex flex-col space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              {product.category || "In Stock"}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {product.title || product.name}
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {product.rating || "4.9"}
            </span>
            <span className="text-sm text-slate-400 dark:text-slate-500">
              • {product.reviewsCount || "128"} reviews
            </span>
          </div>

          <div className="flex items-baseline space-x-3">
            <span className="text-4xl font-black text-slate-900 dark:text-white">
              ${product.price}
            </span>
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            {product.description || "High quality product crafted with attention to detail and designed for daily use."}
          </p>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Quantity</span>
              <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 shadow-sm">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
                >
                  <FaMinus size={10} />
                </button>
                <span className="w-10 text-center font-bold text-slate-800 dark:text-slate-200 select-none">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
                >
                  <FaPlus size={10} />
                </button>
              </div>
            </div>

            {/* ACTION BUTTON - SENDS TO CART */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-white transition-all shadow-lg active:scale-95 ${
                isAdding
                  ? "bg-emerald-600 shadow-emerald-500/25"
                  : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/25"
              }`}
            >
              {isAdding ? (
                <>
                  <FaCheck className="animate-bounce" /> Added to Cart
                </>
              ) : (
                <>
                  <FaShoppingCart /> Add {quantity > 1 ? `(${quantity})` : ""} to Cart
                </>
              )}
            </button>
          </div>
        </section>

      </main>

      {/* Gallery Thumbnails */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Product Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {galleryImages.map((imgUrl, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative rounded-2xl overflow-hidden border-2 transition-all p-3 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-center h-32 focus:outline-none ${
                selectedImage === index
                  ? "border-indigo-600 ring-2 ring-indigo-600/20 shadow-md"
                  : "border-slate-200 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-600"
              }`}
            >
              <img
                src={imgUrl}
                alt={`Angle ${index + 1}`}
                className="max-h-full w-auto object-contain hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </section>

      {/* LIGHTBOX ENLARGED MODAL */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-slate-800/60 hover:bg-slate-800 p-3 rounded-full transition z-10"
            aria-label="Close fullscreen view"
          >
            <FaTimes size={20} />
          </button>

          {/* Previous Arrow */}
          {galleryImages.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              className="absolute left-4 sm:left-6 text-white/80 hover:text-white bg-slate-800/60 hover:bg-slate-800 p-3 sm:p-4 rounded-full transition z-10"
              aria-label="Previous image"
            >
              <FaChevronLeft size={20} />
            </button>
          )}

          {/* Enlarged Image */}
          <div 
            className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={product.title || "Enlarged view"}
              className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
            />
            {galleryImages.length > 1 && (
              <span className="text-white/70 text-sm mt-4 font-medium tracking-wide bg-slate-900/60 px-3 py-1 rounded-full border border-white/10">
                {selectedImage + 1} of {galleryImages.length}
              </span>
            )}
          </div>

          
          {galleryImages.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-4 sm:right-6 text-white/80 hover:text-white bg-slate-800/60 hover:bg-slate-800 p-3 sm:p-4 rounded-full transition z-10"
              aria-label="Next image"
            >
              <FaChevronRight size={20} />
            </button>
          )}
        </div>
      )}

    </div>
  );
}

export default ProductDetail;