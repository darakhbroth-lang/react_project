import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import CartItem from '../components/cart/CartItem.jsx'
import Button from '../components/ui/Button.jsx'

export default function Cartpage() {
  const { items, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Your cart is empty</h1>
        <p className="text-ink/60 mb-8">Nothing here yet — go find something worth carrying home.</p>
        <Link to="/shop">
          <Button>Shop the collection</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 bg-black">
      <h1 className="font-display text-4xl mb-10">Your cart</h1>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <button onClick={clearCart} className="text-xs text-ink/40 hover:text-clay mt-4">
            Clear cart
          </button>
        </div>

        <div className="border border-ink/10 p-6 h-fit">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-ink/60">Subtotal</span>
            <span className="font-mono">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm mb-6">
            <span className="text-ink/60">Shipping</span>
            <span className="text-ink/40">Calculated at checkout</span>
          </div>
          <Link to="/checkout">
            <Button className="w-full">Proceed to checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
