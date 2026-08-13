import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-2 bg-gray-900 text-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl mb-2">TECH</p>
          <p className="text-sm text-ink/60 max-w-xs">
            Small-batch, plant-based apothecary goods, formulated and poured in-house.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Shop</p>
          <ul className="space-y-2 text-sm text-ink/70">
           <li><Link to="/shop">Gaming</Link></li> 
            <li><Link to="/shop">Samsung</Link></li>
            <li><Link to="/shop">Apple</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Studio</p>
          <ul className="space-y-2 text-sm text-ink/70">
            <li>Our process</li>
            <li>Ingredients</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink/10 py-6 text-center text-xs text-ink/40 font-mono">
        © {new Date().getFullYear()} Folia. All rights reserved.
      </div>
    </footer>
  )
}
