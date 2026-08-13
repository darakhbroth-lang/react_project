import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-32 text-center">
      <p className="font-mono text-ink/40 mb-4">404</p>
      <h1 className="font-display text-4xl mb-6">This page wandered off.</h1>
      <p className="text-ink/60 mb-10">The page you're looking for doesn't exist, or has moved.</p>
      <Link to="/">
        <Button>Back to home</Button>
      </Link>
    </div>
  )
}
