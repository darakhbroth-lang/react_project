import { useEffect } from 'react'

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-[2px] animate-in fade-in"
      />
      <div className="relative bg-parchment-50 w-full max-w-md shadow-card p-8 animate-in fade-in zoom-in-95">
        <div className="flex items-start justify-between mb-6">
          {title && <h3 className="text-xl font-display">{title}</h3>}
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-ink/50 hover:text-ink text-xl leading-none"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
