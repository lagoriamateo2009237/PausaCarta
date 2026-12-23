import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ITEMS, fmtPrecio } from '../data/menu.js'

const FAVORITOS = ITEMS.filter(
  (item) => item.img && (item.tag === 'fav' || item.nombre === 'Cookie Clásica'),
)

const lista = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const tarjeta = {
  hidden: { opacity: 0, x: 45 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Favoritos({ onSelect }) {
  const railRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const mover = (direccion) => {
    railRef.current?.scrollBy({
      left: direccion * 390,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section id="favoritos" className="scroll-mt-36 overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between gap-6"
        >
          <div>
            <p className="font-hand text-3xl text-sage-600">Los que siempre vuelven</p>
            <h2 className="mt-1 font-display text-4xl font-light tracking-tight text-espresso sm:text-5xl">
              Favoritos de la casa
            </h2>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => mover(-1)}
              aria-label="Ver favoritos anteriores"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 text-espresso transition hover:bg-papel"
            >
              ←
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => mover(1)}
              aria-label="Ver más favoritos"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-800 text-crema transition hover:bg-sage-700"
            >
              →
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        ref={railRef}
        variants={lista}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="no-scrollbar mx-auto mt-9 flex max-w-[1400px] snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-5 sm:px-8"
      >
        {FAVORITOS.map((item) => (
          <motion.button
            key={item.nombre}
            variants={tarjeta}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onSelect(item)}
            className="group relative aspect-[4/5] w-[78vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-sage-800 text-left shadow-[0_18px_50px_rgba(38,36,31,0.14)] sm:w-[360px]"
          >
            <img
              src={item.img}
              alt={item.nombre}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full bg-crema/90 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-sage-800 backdrop-blur-sm">
              FAVORITO ★
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 text-crema">
              <div className="flex items-end justify-between gap-4">
                <h3 className="font-display text-2xl font-light leading-tight">{item.nombre}</h3>
                <span className="shrink-0 font-display text-lg font-medium">{fmtPrecio(item.precio)}</span>
              </div>
              {item.desc && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-crema/70">{item.desc}</p>}
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-crema/90">
                Ver detalle
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>
      <p className="mt-1 text-center text-xs text-espresso/40 sm:hidden">Deslizá para ver más</p>
    </section>
  )
}
