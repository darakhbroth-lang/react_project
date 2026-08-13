import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import Button from '../components/ui/Button.jsx'

export default function Checkoutpage() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)

  const shipping = items.length > 0 ? 6.5 : 0
  const total = subtotal + shipping

  const handleSubmit = (e) => {
    e.preventDefault()
    setPlacing(true)
    setTimeout(() => {
      clearCart()
      navigate('/', { state: { orderPlaced: true } })
    }, 900)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Nothing to check out</h1>
        <Link to="/shop" className="text-sm text-ink/60 hover:text-ink underline">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-black">
      <h1 className="font-display text-4xl mb-10">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-12">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-8">
          <div>
            <p className="eyebrow mb-4">Contact</p>
            <input required type="email" placeholder="Email address" className="w-full border border-ink/20 px-4 py-3 text-sm bg-transparent" />
          </div>

          <div>
            <p className="eyebrow mb-4">Shipping address</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="First name" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="Last name" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="Address" className="sm:col-span-2 border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="City" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="Postal code" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">Payment</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Card number" className="sm:col-span-2 border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="MM / YY" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
              <input required placeholder="CVC" className="border border-ink/20 px-4 py-3 text-sm bg-transparent" />
            </div>
          </div>

          <Button type="submit" disabled={placing} className="w-full">
            {placing ? 'Placing order…' : `Pay ${formatCurrency(total)}`}
          </Button>
        </form>

        <div className="md:col-span-2 border border-ink/10 p-6 h-fit">
          <p className="eyebrow mb-4">Order summary</p>
          <div className="space-y-3 mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-ink/70">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-mono">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-ink/10 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-mono">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-ink/60">Shipping</span>
              <span className="font-mono">{formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between text-base pt-2 border-t border-ink/10">
              <span>Total</span>
              <span className="font-mono">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
