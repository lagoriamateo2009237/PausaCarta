import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { CATEGORIAS } from '../data/menu.js'

export default function Barra({ q, setQ }) {
  const [activa, setActiva] = useState('cafeteria')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiva(e.target.id.replace('cat-', ''))
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )
    for (const c of CATEGORIAS) {
      const el = document.getElementById(`cat-${c.id}`)
      if (el) obs.observe(el)
    }
    return () => obs.disconnect()
  }, [q])

  const irA = (id) => {
    setQ('')
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth' })
      })
    })
  }

  return (
    <div className="sticky top-0 z-40 border-b border-espresso/10 bg-crema/90 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-4 pt-3">
        <label className="flex items-center gap-3 rounded-full bg-papel px-4 py-2.5 ring-1 ring-espresso/5 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-sage-500">
          <svg className="h-4 w-4 shrink-0 text-espresso/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="¿Qué te provoca? Buscá matcha, cookie, waffle…"
            aria-label="Buscar en la carta"
            className="w-full rounded-md bg-transparent text-base text-espresso placeholder:text-espresso/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          />
          {q && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => setQ('')}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-espresso/10 text-xs text-espresso/60"
              aria-label="Limpiar búsqueda"
            >
              ✕
            </motion.button>
          )}
        </label>
      </div>

      <nav aria-label="Categorías de la carta" className="no-scrollbar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
        {CATEGORIAS.map((c) => {
          const seleccionada = activa === c.id && !q
          return (
            <motion.button
              key={c.id}
              onClick={() => irA(c.id)}
              whileTap={{ scale: 0.96 }}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                seleccionada ? 'text-crema' : 'bg-sage-100 text-espresso/70 hover:bg-sage-200'
              }`}
            >
              {seleccionada && (
                <motion.span
                  layoutId="categoria-activa"
                  className="absolute inset-0 rounded-full bg-sage-800"
                  transition={{ type: 'spring', bounce: 0.18, visualDuration: 0.4 }}
                />
              )}
              <span className="relative z-10">{c.nombre}</span>
            </motion.button>
          )
        })}
      </nav>
    </div>
  )
}
