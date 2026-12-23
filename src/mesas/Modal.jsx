import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

export default function Modal({ onClose, label, children, ancho = 'sm:max-w-lg' }) {
  const cerrarRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    cerrarRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 bg-espresso/65 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-label={label}
        initial={{ opacity: 0, y: 65, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 45, scale: 0.985, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.42 }}
        className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[30px] bg-crema shadow-2xl sm:rounded-[30px] ${ancho}`}
      >
        <button
          ref={cerrarRef}
          onClick={onClose}
          aria-label={`Cerrar ${label}`}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-crema/90 text-espresso shadow-sm ring-1 ring-espresso/10 backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
        >
          ✕
        </button>
        {children}
      </motion.section>
    </div>
  )
}
