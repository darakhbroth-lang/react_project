import { NavLink } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
]

export default function Navbar() {
  const { count, openDrawer } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-gray-900 text-white backdrop-blur border-b ">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="font-display text-2xl tracking-tight">
          TECH SHOP
        </NavLink>

        <nav className="hidden sm:flex items-center gap-8 text-sm tracking-wide">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `pb-1 border-b transition-colors ${
                  isActive ? 'border-ink text-ink' : 'border-transparent text-ink/60 hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={openDrawer}
          className="relative flex items-center gap-2 text-sm tracking-wide group"
          aria-label={`Open cart, ${count} items`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 6h2l2 12h10l2-8H7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="16" cy="20" r="1" />
          </svg>
          <span className="hidden sm:inline group-hover:text-ink/70">Cart</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-3 sm:static sm:ml-0 bg-clay text-parchment-50 text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
