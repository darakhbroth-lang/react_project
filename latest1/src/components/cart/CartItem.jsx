import { formatCurrency } from '../../utils/formatCurrency.js'
import { useCart } from '../../hooks/useCart.js'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <div className="flex gap-4 py-4 border-b bg-gray-900 text-white">

      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-gray-100">
        <img 
          src={item.img} 
          alt={item.name || 'Product'} 
          className="h-full w-full object-cover" 
        />
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm leading-snug">{item.name}</p>
          <button
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name}`}
            className="text-red-700 font-bold"
          >
            Remove
          </button>
        </div>
        <p className="font-mono text-sm text-ink/60 mt-1">{formatCurrency(item.price)}</p>

        <div className="flex items-center border border-ink/20 w-fit mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-7 h-7 text-sm hover:bg-ink/5"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-mono">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-7 h-7 text-sm hover:bg-ink/5"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}