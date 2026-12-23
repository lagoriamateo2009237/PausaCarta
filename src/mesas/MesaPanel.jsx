import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ITEMS, CATEGORIAS, fmtPrecio } from '../data/menu.js'
import Modal from './Modal.jsx'
import { totalMesa, cantItems, fmt, haceMin, montoDescuento, textoDescuento } from './useMesas.js'

function IconoMenos() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  )
}

function IconoMas() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

function SelectorProductos({ mesa, agregar, quitar }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('todas')
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const query = norm(q.trim())
  const cant = (nombre) => mesa.items.find((i) => i.nombre === nombre)?.cant || 0
  const lista = ITEMS.filter(
    (i) => (cat === 'todas' || i.cat === cat) && (!query || norm(i.nombre).includes(query)),
  )

  return (
    <div>
      <label className="flex items-center gap-2 rounded-2xl bg-papel px-4 py-3 ring-1 ring-espresso/5 focus-within:ring-2 focus-within:ring-sage-500">
        <svg className="h-4 w-4 text-espresso/35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar en la carta…"
          aria-label="Buscar producto para la comanda"
          className="w-full rounded-md bg-transparent text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
        />
      </label>
      <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
        {[{ id: 'todas', nombre: 'Todas' }, ...CATEGORIAS].map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
              cat === c.id ? 'bg-sage-800 text-crema' : 'bg-sage-100 text-espresso/60 hover:bg-sage-200'
            }`}
          >
            {c.nombre}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl bg-papel/55 p-1 ring-1 ring-espresso/5">
        {lista.map((i) => (
          <div key={i.nombre} className="flex items-center gap-2 rounded-xl px-1.5 py-2 transition hover:bg-white sm:gap-2.5 sm:px-2.5">
            {i.img ? (
              <img src={i.img} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-xl object-cover sm:h-11 sm:w-11" />
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-100 font-display text-xs text-sage-600 sm:h-11 sm:w-11">P</span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-espresso">{i.nombre}</p>
              <p className="text-[11px] text-carbon/50">{fmtPrecio(i.precio)}</p>
            </div>
            <div className="grid shrink-0 grid-cols-[2.25rem_1.25rem_2.25rem] items-center gap-0.5 sm:gap-1">
              {cant(i.nombre) > 0 ? (
                <button onClick={() => quitar(i.nombre)} aria-label={`quitar ${i.nombre}`} className="grid h-9 w-9 place-items-center rounded-full bg-white text-espresso ring-1 ring-espresso/15 shadow-sm transition hover:bg-sage-100 active:bg-sage-200">
                  <IconoMenos />
                </button>
              ) : (
                <span className="h-9 w-9" aria-hidden="true" />
              )}
              <span className={`text-center font-display text-sm font-semibold tabular-nums ${cant(i.nombre) > 0 ? 'text-espresso' : 'text-transparent'}`}>
                {cant(i.nombre) > 0 ? cant(i.nombre) : 0}
              </span>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => agregar(i.nombre, i.precio)} aria-label={`agregar ${i.nombre}`} className="grid h-9 w-9 place-items-center rounded-full bg-sage-700 text-crema shadow-sm transition hover:bg-sage-600 active:bg-sage-800">
                <IconoMas />
              </motion.button>
            </div>
          </div>
        ))}
        {lista.length === 0 && <p className="p-5 text-center text-sm text-carbon/50">No hay productos que coincidan.</p>}
      </div>
    </div>
  )
}

function SelectorDescuento({ descuento, setDescuento, subtotal }) {
  const cambiarTipo = (tipo) => setDescuento({ tipo, valor: tipo === 'ninguno' ? 0 : descuento.valor || '' })
  return (
    <div className="rounded-3xl bg-papel/70 p-4 ring-1 ring-espresso/5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-base font-medium text-espresso">¿Hay algún descuento?</p>
          <p className="mt-0.5 text-xs text-carbon/50">Se aplica sobre el total de la comanda.</p>
        </div>
        <span className="text-xl">%</span>
      </div>
      <div className="mt-3 flex gap-2">
        <select
          value={descuento.tipo}
          onChange={(e) => cambiarTipo(e.target.value)}
          aria-label="Tipo de descuento"
          className="min-w-0 flex-1 rounded-xl border-0 bg-white px-3 py-2.5 text-base ring-1 ring-espresso/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
        >
          <option value="ninguno">Sin descuento</option>
          <option value="porcentaje">Porcentaje (%)</option>
          <option value="monto">Monto fijo ($)</option>
        </select>
        {descuento.tipo !== 'ninguno' && (
          <input
            type="number"
            min="0"
            max={descuento.tipo === 'porcentaje' ? 100 : subtotal}
            value={descuento.valor}
            onChange={(e) => setDescuento({ ...descuento, valor: e.target.value })}
            placeholder={descuento.tipo === 'porcentaje' ? '10' : '5000'}
            aria-label="Valor del descuento"
            className="w-28 rounded-xl border-0 bg-white px-3 py-2.5 text-right font-display text-base ring-1 ring-espresso/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          />
        )}
      </div>
      {descuento.tipo === 'porcentaje' && (
        <div className="mt-2 flex gap-1.5">
          {[5, 10, 15, 20].map((valor) => (
            <button
              key={valor}
              onClick={() => setDescuento({ tipo: 'porcentaje', valor })}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${Number(descuento.valor) === valor ? 'bg-sage-800 text-crema' : 'bg-white text-espresso/60 hover:bg-sage-100'}`}
            >
              {valor}%
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function MesaPanel({ mesa, h, onClose, onCobrada }) {
  const [medio, setMedio] = useState(null)
  const [descuento, setDescuento] = useState({ tipo: 'ninguno', valor: 0 })
  const subtotal = totalMesa(mesa)
  const monto = montoDescuento(subtotal, descuento)
  const total = subtotal - monto
  const n = cantItems(mesa)

  const confirmarCobro = () => {
    const ticket = h.cobrar(mesa.id, medio, descuento)
    if (ticket) {
      onCobrada(ticket)
      onClose()
    }
  }

  return (
    <Modal onClose={onClose} label={`Mesa ${mesa.id}`} ancho="sm:max-w-xl">
      <div className="bg-sage-900 px-6 pb-5 pt-6 text-crema">
        <p className="text-[10px] font-semibold tracking-[0.3em] text-sage-300">COMANDA</p>
        <div className="mt-1 flex items-end gap-3">
          <h2 className="font-display text-3xl font-light">Mesa {String(mesa.id).padStart(2, '0')}</h2>
          <span className={`mb-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${mesa.estado === 'cobrando' ? 'bg-caramelo text-crema' : 'bg-crema/10 text-sage-100'}`}>
            {mesa.estado === 'libre' ? 'LIBRE' : mesa.estado === 'cobrando' ? 'CUENTA' : 'EN CURSO'}
          </span>
        </div>
        {mesa.estado !== 'libre' && <p className="mt-2 text-xs text-sage-200/70">Abierta hace {haceMin(mesa.abiertaEn)} · {n} {n === 1 ? 'producto' : 'productos'}</p>}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
        {mesa.estado === 'libre' ? (
          <div className="py-12 text-center">
            <span className="font-display text-7xl font-light text-sage-100">{String(mesa.id).padStart(2, '0')}</span>
            <p className="mt-2 font-display text-xl font-light text-espresso/75">Una mesa lista para empezar</p>
            <p className="mt-1 text-sm text-carbon/50">Abrila y cargá el primer pedido.</p>
            <motion.button whileTap={{ scale: 0.97 }} onClick={() => h.abrir(mesa.id)} className="mt-6 rounded-full bg-sage-800 px-8 py-3.5 font-display text-sm font-medium text-crema shadow-lg shadow-sage-800/20">
              ABRIR MESA
            </motion.button>
          </div>
        ) : (
          <>
            {mesa.items.length === 0 ? (
              <p className="rounded-2xl bg-papel px-4 py-7 text-center text-sm text-carbon/55">Comanda vacía — elegí algo de la carta.</p>
            ) : (
              <div className="rounded-3xl bg-white p-4 ring-1 ring-espresso/5">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[10px] font-semibold tracking-widest text-carbon/45">PEDIDO ACTUAL</p>
                  <span className="text-xs text-carbon/45">{n} ítems</span>
                </div>
                <ul className="divide-y divide-espresso/5">
                  <AnimatePresence initial={false}>
                    {mesa.items.map((i) => (
                      <motion.li layout key={i.nombre} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="min-w-0 flex-1 text-sm text-espresso"><b className="mr-1.5 font-display text-sage-700">{i.cant}×</b><span className="truncate">{i.nombre}</span></span>
                        <span className="flex shrink-0 items-center gap-2.5">
                          <span className="font-display text-sm text-espresso/80 tabular-nums">{fmt(i.precio * i.cant)}</span>
                          <button onClick={() => h.quitar(mesa.id, i.nombre)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-papel text-espresso/60 ring-1 ring-espresso/10 transition hover:bg-sage-200 active:bg-sage-300" aria-label={`quitar-comanda ${i.nombre}`}>
                            <IconoMenos />
                          </button>
                        </span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            )}

            {mesa.estado === 'ocupada' ? (
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-semibold tracking-widest text-carbon/45">SUMAR PRODUCTOS</p>
                  <span className="font-display text-xl font-semibold text-sage-800">{fmt(subtotal)}</span>
                </div>
                <SelectorProductos mesa={mesa} agregar={(nombre, precio) => h.agregar(mesa.id, nombre, precio)} quitar={(nombre) => h.quitar(mesa.id, nombre)} />
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <SelectorDescuento descuento={descuento} setDescuento={setDescuento} subtotal={subtotal} />
                <div className="rounded-3xl bg-sage-900 px-5 py-4 text-crema">
                  <div className="flex justify-between text-sm text-sage-200/75"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                  <div className="mt-2 flex justify-between text-sm text-sage-200/75"><span>Descuento</span><span>{monto ? textoDescuento({ ...descuento, monto }) : '—'}</span></div>
                  <div className="mt-3 flex items-end justify-between border-t border-crema/15 pt-3">
                    <span className="text-xs tracking-widest text-sage-200/70">TOTAL FINAL</span>
                    <motion.span key={total} initial={{ scale: 1.08 }} animate={{ scale: 1 }} className="font-display text-3xl font-semibold">{fmt(total)}</motion.span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {mesa.estado !== 'libre' && (
        <div className="border-t border-espresso/10 bg-white/80 px-5 py-4 backdrop-blur sm:px-6">
          {mesa.estado === 'ocupada' ? (
            <div className="flex items-center justify-between gap-3">
              <button onClick={() => h.liberar(mesa.id)} className="text-xs text-carbon/45 underline underline-offset-4 transition hover:text-caramelo">liberar sin cobrar</button>
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => h.pedirCuenta(mesa.id)} disabled={mesa.items.length === 0} className="rounded-full bg-espresso px-7 py-3 font-display text-sm font-medium text-crema transition hover:bg-carbon disabled:opacity-30">
                PEDIR CUENTA
              </motion.button>
            </div>
          ) : (
            <div>
              <p className="mb-2 text-[10px] font-semibold tracking-widest text-carbon/45">MEDIO DE PAGO</p>
              <div className="grid grid-cols-3 gap-2">
                {['Efectivo', 'Débito', 'QR (MP)'].map((m) => (
                  <button key={m} onClick={() => setMedio(m)} aria-label={`medio ${m}`} className={`rounded-2xl border px-2 py-3 text-sm font-medium transition ${medio === m ? 'border-sage-700 bg-sage-800 text-crema shadow-md' : 'border-espresso/10 bg-white text-espresso/65 hover:bg-sage-100'}`}>
                    {m}
                  </button>
                ))}
              </div>
              <motion.button whileTap={{ scale: 0.98 }} onClick={confirmarCobro} disabled={!medio} aria-label="Confirmar cobro" className="mt-3 w-full rounded-full bg-sage-800 py-3.5 font-display text-sm font-semibold tracking-wide text-crema transition hover:bg-sage-700 disabled:opacity-30">
                COBRAR {fmt(total)}{medio ? ` · ${medio.toUpperCase()}` : ''}
              </motion.button>
              <button onClick={() => h.editar(mesa.id)} className="mt-2 w-full text-center text-xs text-carbon/45 underline underline-offset-4">Volver a editar la comanda</button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
