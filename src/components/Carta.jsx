import { motion } from 'motion/react'
import { CATEGORIAS, ITEMS, fmtPrecio } from '../data/menu.js'

function TarjetaFoto({ item, onSelect }) {
  return (
    <motion.button
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onSelect(item)}
      className="group overflow-hidden rounded-3xl bg-white text-left ring-1 ring-espresso/5 shadow-[0_8px_30px_rgba(38,36,31,0.07)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-papel">
        <img
          src={item.img}
          alt={item.nombre}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        {item.tag === 'fav' && (
          <span className="absolute left-4 top-4 rounded-full bg-crema/95 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-sage-800 shadow-sm">
            FAVORITO ★
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-medium leading-snug text-espresso">{item.nombre}</h3>
          <span className="shrink-0 font-display text-base font-semibold text-sage-800">{fmtPrecio(item.precio)}</span>
        </div>
        {item.desc && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-carbon/65">{item.desc}</p>}
      </div>
    </motion.button>
  )
}

function FilaProducto({ item, onSelect, miniatura = false }) {
  return (
    <motion.button
      whileTap={{ scale: 0.995 }}
      onClick={() => onSelect(item)}
      className="group flex w-full items-center gap-4 border-b border-espresso/10 px-2 py-4 text-left transition-colors hover:bg-papel/55 sm:px-3"
    >
      {miniatura && item.img && (
        <img src={item.img} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-medium leading-snug text-espresso">{item.nombre}</h3>
          {item.tag === 'fav' && <span className="text-xs text-caramelo" title="Favorito de la casa">★</span>}
        </div>
        {item.desc && <p className="mt-1 line-clamp-2 max-w-2xl text-sm leading-relaxed text-carbon/55">{item.desc}</p>}
      </div>
      <span className="shrink-0 font-display text-sm font-semibold text-sage-800 sm:text-base">{fmtPrecio(item.precio)}</span>
      <span className="hidden text-espresso/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-sage-700 sm:inline">↗</span>
    </motion.button>
  )
}

const seccionAnimacion = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function Seccion({ cat, items, onSelect }) {
  const conFoto = items.filter((item) => item.img)
  const sinFoto = items.filter((item) => !item.img)

  return (
    <motion.section
      id={`cat-${cat.id}`}
      variants={seccionAnimacion}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      className="scroll-mt-36"
    >
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-light tracking-tight text-espresso sm:text-5xl">{cat.nombre}</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-px w-20 origin-left bg-sage-500"
          />
          <p className="mt-3 text-sm text-carbon/55">{cat.tagline}</p>
        </div>
        <span className="shrink-0 text-xs font-medium text-sage-600">
          {items.length} {items.length === 1 ? 'producto' : 'productos'}
        </span>
      </div>

      {conFoto.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {conFoto.map((item) => (
            <TarjetaFoto key={item.nombre} item={item} onSelect={onSelect} />
          ))}
        </div>
      )}

      {sinFoto.length > 0 && (
        <div className={conFoto.length > 0 ? 'mt-8 border-t border-espresso/10' : 'border-t border-espresso/10'}>
          {sinFoto.map((item) => (
            <FilaProducto key={item.nombre} item={item} onSelect={onSelect} />
          ))}
        </div>
      )}
    </motion.section>
  )
}

export default function Carta({ q, onSelect }) {
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const query = norm(q.trim())

  if (query) {
    const resultados = ITEMS.filter(
      (i) => norm(i.nombre).includes(query) || norm(i.desc || '').includes(query),
    )
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <motion.div key={query} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <p className="text-sm text-carbon/55">
            <strong className="font-display text-2xl font-light text-espresso">{resultados.length}</strong>{' '}
            {resultados.length === 1 ? 'resultado' : 'resultados'} para “{q.trim()}”
          </p>
          <div className="mt-6 border-t border-espresso/10">
            {resultados.map((item) => (
              <FilaProducto key={item.nombre} item={item} onSelect={onSelect} miniatura />
            ))}
          </div>
          {resultados.length === 0 && (
            <div className="mt-6 rounded-3xl bg-papel px-6 py-14 text-center">
              <p className="font-hand text-4xl text-sage-700">Todavía no está en la carta</p>
              <p className="mt-3 text-sm text-carbon/55">Probá con “latte”, “cookie” o “waffle”.</p>
            </div>
          )}
        </motion.div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl space-y-20 px-4 pb-16 pt-4 sm:space-y-28 sm:px-6 sm:pb-24">
      {CATEGORIAS.map((cat) => (
        <Seccion
          key={cat.id}
          cat={cat}
          items={ITEMS.filter((i) => i.cat === cat.id)}
          onSelect={onSelect}
        />
      ))}
    </main>
  )
}
