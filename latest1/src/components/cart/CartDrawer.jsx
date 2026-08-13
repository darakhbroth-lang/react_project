import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'
import { formatCurrency } from '../../utils/formatCurrency.js'
import CartItem from './CartItem.jsx'
import Button from '../ui/Button.jsx'

export default function CartDrawer() {
  const { items, subtotal, isDrawerOpen, closeDrawer } = useCart()

  useEffect(() => {
    if (!isDrawerOpen) return
    const onKey = (e) => e.key === 'Escape' && closeDrawer()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen, closeDrawer])

  return (
    <div
      className={`fixed inset-0 z-50 ${isDrawerOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isDrawerOpen}
    >
      <button
        aria-label="Close cart"
        onClick={closeDrawer}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-parchment-50 shadow-card flex flex-col transition-transform duration-300 ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b text-white bg-gray-900">
          <h2 className="font-display text-xl">Your cart</h2>
          <button onClick={closeDrawer} aria-label="Close cart" className="text-xl text-ink/50 hover:text-ink">
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 bg-gray-900 text-white">
          {items.length === 0 ? (
            <p className="text-sm text-ink/50 py-10 text-center">Your cart is empty.</p>
          ) : (
            items.map((item) => <CartItem key={item.id} item={item} />)
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t bg-gray-900 text-white fond-bold">
            <div className="flex justify-between text-sm mb-4">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <Link to="/checkout" onClick={closeDrawer}>
              <Button className="w-full">Checkout</Button>
            </Link>
            <Link
              to="/cart"
              onClick={closeDrawer}
              className="block text-center text-xs text-ink/50 hover:text-ink mt-3"
            >
              View full cart
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
