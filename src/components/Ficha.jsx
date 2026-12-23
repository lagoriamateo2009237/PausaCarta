import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { fmtPrecio } from '../data/menu.js'

export default function Ficha({ item, onClose }) {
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
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-espresso/60 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={item.nombre}
        initial={{ opacity: 0, y: 80, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.98, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', bounce: 0.16, visualDuration: 0.45 }}
        className="relative max-h-[88dvh] w-full overflow-y-auto rounded-t-[32px] bg-crema shadow-2xl sm:max-w-md sm:rounded-[32px]"
      >
        {item.img && (
          <div className="relative overflow-hidden">
            <motion.img
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              src={item.img}
              alt={item.nombre}
              className="h-64 w-full object-cover sm:h-72"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-crema to-transparent" />
          </div>
        )}

        <button
          ref={cerrarRef}
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-espresso/50 text-crema backdrop-blur-sm transition hover:bg-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-crema"
        >
          ✕
        </button>

        <div className={`px-6 pb-8 ${item.img ? 'pt-2' : 'pt-8'}`}>
          {item.tag === 'fav' && (
            <span className="text-[10px] font-semibold tracking-[0.25em] text-caramelo">FAVORITO DE LA CASA ★</span>
          )}
          <div className="mt-1 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-medium leading-tight text-espresso">{item.nombre}</h3>
            <span className="shrink-0 font-display text-2xl font-semibold text-sage-800">{fmtPrecio(item.precio)}</span>
          </div>
          {item.desc && <p className="mt-4 text-sm leading-relaxed text-carbon/75">{item.desc}</p>}

          <div className="mt-6 border-t border-espresso/10 pt-4">
            <p className="text-xs text-carbon/50">Precios en pesos argentinos · Válido hasta agotar stock</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
