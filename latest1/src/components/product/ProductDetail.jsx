import { useState } from 'react'
import { formatCurrency } from '../../utils/formatCurrency.js'
import { useCart } from '../../hooks/useCart.js'
import Button from '../ui/Button.jsx'

export default function ProductDetail({ product, relatedProducts = [] }) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  return (
    <div className="space-y-16">
      {/* Main Product Details */}
      <div className="grid md:grid-cols-2 gap-12">
        <img 
          src={product.img} 
          alt={product.name}
          className="h-130 w-100 shadow-md shadow-gray-700 rounded-2xl object-cover"
        />

        <div>
          <p className="eyebrow mb-3">{product.category}</p>
          <h1 className="font-display text-4xl mb-4">{product.name}</h1>
          <p className="font-bold text-xl mb-6">{formatCurrency(product.price)}</p>
          <p className="text-black mb-8">{product.description}</p>

          <div className="mb-8">
            <p className=" text-red-900 font-bold mb-2">Notes</p>
            <div className="flex flex-wrap gap-2">
              {product.notes?.map((note) => (
                <span key={note} className="text-xs border rounded-2xl px-3 py-1">
                  {note}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-2xl shadow-md shadow-gray-400">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center text-red-800">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 hover:bg-ink/5"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <Button 
              className="flex border rounded-2xl text-white font-bold hover:bg-blue-900 bg-blue-800 w-34" 
              onClick={() => addItem(product, quantity)}
            >
              Add to cart
            </Button>
          </div>

          <p className="text-xs text-ink/40 font-mono">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <div 
                key={item.id} 
                className="border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                  <p className="text-xs text-gray-500 mb-1">{item.category}</p>
                  <h3 className="font-bold text-lg mb-2 line-clamp-1">{item.name}</h3>
                </div>
                <div className="flex items-center justify-between mt-4 pt-2 border-t">
                  <span className="font-semibold">{formatCurrency(item.price)}</span>
                  <Button 
                    className="px-3 py-1 text-xs border rounded-xl bg-blue-800 text-white font-bold"
                    onClick={() => addItem(item, 1)}
                  >
                    Add
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}