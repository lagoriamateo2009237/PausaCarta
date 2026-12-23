import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Modal from './Modal.jsx'
import { fmt, fmtHora, fmtFechaHora, resumenTickets, textoDescuento } from './useMesas.js'

function Pestanas({ valor, setValor, opciones, id }) {
  return (
    <div className="inline-flex rounded-full bg-papel p-1 ring-1 ring-espresso/5">
      {opciones.map((op) => (
        <button key={op.id} onClick={() => setValor(op.id)} className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${valor === op.id ? 'text-crema' : 'text-espresso/55 hover:text-espresso'}`}>
          {valor === op.id && <motion.span layoutId={`pestana-${id}`} className="absolute inset-0 rounded-full bg-sage-800" transition={{ type: 'spring', bounce: 0.15, visualDuration: 0.35 }} />}
          <span className="relative z-10">{op.nombre}</span>
        </button>
      ))}
    </div>
  )
}

function DesgloseMedios({ resumen }) {
  return (
    <div className="space-y-3">
      {Object.entries(resumen.medios).map(([medio, datos]) => {
        const porcentaje = resumen.neto ? Math.round((datos.total / resumen.neto) * 100) : 0
        return (
          <div key={medio}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-espresso/75">{medio} <span className="text-xs text-carbon/40">· {datos.tickets} tickets</span></span>
              <span className="font-display font-medium text-espresso">{fmt(datos.total)} <span className="ml-1 text-xs text-carbon/40">{porcentaje}%</span></span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-sage-100">
              <motion.div initial={{ width: 0 }} animate={{ width: `${porcentaje}%` }} transition={{ duration: 0.5 }} className="h-full rounded-full bg-sage-600" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TicketDetalle({ ticket, onClose }) {
  return (
    <Modal onClose={onClose} label={`Ticket ${ticket.numero}`} ancho="sm:max-w-md">
      <div className="bg-sage-900 px-6 pb-5 pt-6 text-crema">
        <p className="text-xs text-sage-300">TICKET #{String(ticket.numero).padStart(3, '0')} · MESA {ticket.mesa}</p>
        <h2 className="mt-1 font-display text-3xl font-light">{fmt(ticket.total)}</h2>
        <p className="mt-2 text-xs text-sage-200/70">{fmtFechaHora(ticket.hora)} · {ticket.medio}</p>
      </div>
      <div className="overflow-y-auto px-6 py-5">
        <p className="text-[10px] font-semibold tracking-widest text-carbon/45">DETALLE DEL PEDIDO</p>
        <ul className="mt-2 divide-y divide-espresso/5">
          {ticket.items.map((item) => (
            <li key={item.nombre} className="flex justify-between gap-4 py-2.5 text-sm">
              <span><b className="mr-1.5 font-display text-sage-700">{item.cant}×</b>{item.nombre}</span>
              <span className="shrink-0 font-display">{fmt(item.precio * item.cant)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 border-t border-espresso/10 pt-4 text-sm">
          <div className="flex justify-between text-carbon/60"><span>Subtotal</span><span>{fmt(ticket.subtotal)}</span></div>
          <div className="flex justify-between text-carbon/60"><span>Descuento</span><span>{textoDescuento(ticket.descuento)}</span></div>
          <div className="flex justify-between border-t border-espresso/10 pt-3 font-display text-xl font-semibold text-sage-800"><span>Total cobrado</span><span>{fmt(ticket.total)}</span></div>
        </div>
      </div>
    </Modal>
  )
}

function CierreDetalle({ cierre, onClose }) {
  const resumen = cierre.resumen || resumenTickets(cierre.tickets)
  return (
    <Modal onClose={onClose} label={`Cierre de caja ${cierre.numero}`} ancho="sm:max-w-2xl">
      <div className="bg-sage-900 px-6 pb-6 pt-6 text-crema">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-700 text-xl">✓</span>
          <div>
            <p className="text-xs text-sage-300">CIERRE #{String(cierre.numero).padStart(2, '0')} GUARDADO</p>
            <h2 className="font-display text-2xl font-light">Caja cerrada</h2>
          </div>
        </div>
        <p className="mt-4 text-sm text-sage-200/75">Cerrada el {fmtFechaHora(cierre.cerradoEn)}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div><p className="font-display text-2xl font-semibold">{fmt(resumen.neto)}</p><p className="text-[10px] tracking-widest text-sage-300">TOTAL NETO</p></div>
          <div><p className="font-display text-2xl font-semibold">{resumen.tickets}</p><p className="text-[10px] tracking-widest text-sage-300">PEDIDOS</p></div>
          <div><p className="font-display text-2xl font-semibold">{fmt(resumen.promedio)}</p><p className="text-[10px] tracking-widest text-sage-300">PROMEDIO</p></div>
        </div>
      </div>
      <div className="overflow-y-auto px-6 py-5">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-widest text-carbon/45">POR MEDIO DE PAGO</p>
            <DesgloseMedios resumen={resumen} />
            <div className="mt-5 space-y-1.5 border-t border-espresso/10 pt-3 text-sm text-carbon/60">
              <div className="flex justify-between"><span>Subtotal</span><span>{fmt(resumen.subtotal)}</span></div>
              <div className="flex justify-between"><span>Descuentos</span><span>−{fmt(resumen.descuentos)}</span></div>
              <div className="flex justify-between"><span>Unidades vendidas</span><span>{resumen.unidades}</span></div>
            </div>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-semibold tracking-widest text-carbon/45">PRODUCTOS VENDIDOS</p>
            <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
              {resumen.productos.map((p) => (
                <div key={p.nombre} className="flex justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate"><b className="mr-1 font-display text-sage-700">{p.cant}×</b>{p.nombre}</span>
                  <span className="shrink-0 font-display text-espresso/75">{fmt(p.total)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 border-t border-espresso/10 pt-4">
          <p className="mb-2 text-[10px] font-semibold tracking-widest text-carbon/45">TODOS LOS TICKETS DEL CIERRE</p>
          <div className="max-h-44 overflow-y-auto">
            {[...cierre.tickets].sort((a, b) => b.hora - a.hora).map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between border-b border-espresso/5 py-2 text-xs">
                <span>#{String(ticket.numero).padStart(3, '0')} · Mesa {ticket.mesa} · {fmtHora(ticket.hora)}</span>
                <span className="text-carbon/50">{ticket.medio}</span>
                <span className="font-display font-medium">{fmt(ticket.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-espresso/10 bg-white/70 px-6 py-4">
        <button onClick={onClose} className="w-full rounded-full bg-sage-800 py-3 font-display text-sm font-medium text-crema">Entendido</button>
      </div>
    </Modal>
  )
}

export default function Caja({ h, avisar }) {
  const [pestana, setPestana] = useState('tickets')
  const [ticketViendo, setTicketViendo] = useState(null)
  const [cierreViendo, setCierreViendo] = useState(null)
  const [confirmarCierre, setConfirmarCierre] = useState(false)
  const resumen = resumenTickets(h.caja)
  const ocupadas = h.mesas.filter((m) => m.estado !== 'libre').length

  const cerrar = () => {
    const cierre = h.cerrarCaja()
    if (!cierre) return
    setConfirmarCierre(false)
    setCierreViendo(cierre)
    setPestana('cierres')
    avisar(`Caja cerrada · ${fmtHora(cierre.cerradoEn)} · ${fmt(cierre.resumen.neto)}`)
  }

  return (
    <div>
      <div className="rounded-3xl bg-white p-5 ring-1 ring-espresso/5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.25em] text-sage-600">TURNO ACTUAL</p>
            <h2 className="mt-1 font-display text-2xl font-light">Caja abierta · {resumen.tickets} {resumen.tickets === 1 ? 'ticket' : 'tickets'}</h2>
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => setConfirmarCierre(true)} disabled={resumen.tickets === 0} className="rounded-full bg-espresso px-6 py-3 font-display text-sm font-medium text-crema transition hover:bg-carbon disabled:opacity-30">
            CERRAR CAJA DEL DÍA
          </motion.button>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['Bruto', resumen.subtotal],
            ['Descuentos', -resumen.descuentos],
            ['Neto cobrado', resumen.neto],
            ['Ticket promedio', resumen.promedio],
          ].map(([label, valor], index) => (
            <div key={label} className={`rounded-2xl px-4 py-3 ${index === 2 ? 'bg-sage-800 text-crema' : 'bg-papel/70'}`}>
              <p className={`font-display text-xl font-semibold ${index === 1 && resumen.descuentos ? 'text-caramelo' : ''}`}>{index === 1 && resumen.descuentos ? '−' : ''}{fmt(Math.abs(valor))}</p>
              <p className={`mt-0.5 text-[10px] tracking-widest ${index === 2 ? 'text-sage-200/70' : 'text-carbon/45'}`}>{label.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Pestanas
          id="caja"
          valor={pestana}
          setValor={setPestana}
          opciones={[
            { id: 'tickets', nombre: `Tickets (${resumen.tickets})` },
            { id: 'productos', nombre: 'Productos' },
            { id: 'cierres', nombre: `Cierres (${h.cierres.length})` },
          ]}
        />
      </div>

      <div className="mt-5">
        {pestana === 'tickets' && (
          resumen.tickets === 0 ? (
            <div className="rounded-3xl bg-papel/60 px-6 py-14 text-center">
              <p className="font-hand text-4xl text-sage-700">La caja está lista</p>
              <p className="mt-2 text-sm text-carbon/50">Cuando cobres una mesa, su ticket y todo el detalle van a aparecer acá.</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-espresso/5">
              {[...h.caja].sort((a, b) => b.hora - a.hora).map((ticket) => (
                <motion.button layout key={ticket.id} onClick={() => setTicketViendo(ticket)} className="flex w-full items-center gap-3 border-b border-espresso/5 px-4 py-4 text-left transition hover:bg-papel/50 sm:px-5">
                  <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-2xl bg-sage-100 font-display text-xs font-semibold text-sage-800">M{ticket.mesa}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-espresso">Ticket #{String(ticket.numero).padStart(3, '0')} <span className="ml-1 font-normal text-carbon/45">· {fmtHora(ticket.hora)}</span></p>
                    <p className="mt-0.5 truncate text-xs text-carbon/50">{ticket.items.map((i) => `${i.cant}× ${i.nombre}`).join(' · ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-base font-semibold text-sage-800">{fmt(ticket.total)}</p>
                    <p className="text-[11px] text-carbon/45">{ticket.medio}</p>
                    {ticket.descuento?.monto > 0 && <p className="text-[10px] font-medium text-caramelo">con descuento</p>}
                  </div>
                </motion.button>
              ))}
            </div>
          )
        )}

        {pestana === 'productos' && (
          <div className="rounded-3xl bg-white p-5 ring-1 ring-espresso/5">
            <div className="flex items-end justify-between">
              <div><p className="text-[10px] font-semibold tracking-widest text-carbon/45">RANKING DEL TURNO</p><h3 className="mt-1 font-display text-xl font-light">Qué se vendió</h3></div>
              <p className="text-sm text-carbon/50">{resumen.unidades} unidades</p>
            </div>
            {resumen.productos.length === 0 ? <p className="py-10 text-center text-sm text-carbon/45">Todavía no hay productos cobrados.</p> : (
              <div className="mt-5 space-y-4">
                {resumen.productos.map((p, index) => (
                  <div key={p.nombre}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate"><span className="mr-2 font-display text-xs text-carbon/35">{String(index + 1).padStart(2, '0')}</span><b className="mr-1 font-display text-sage-700">{p.cant}×</b>{p.nombre}</span>
                      <span className="shrink-0 font-display font-medium">{fmt(p.total)}</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-papel"><motion.div initial={{ width: 0 }} animate={{ width: `${Math.round((p.cant / resumen.productos[0].cant) * 100)}%` }} className="h-full rounded-full bg-sage-500" /></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {pestana === 'cierres' && (
          h.cierres.length === 0 ? (
            <div className="rounded-3xl bg-papel/60 px-6 py-14 text-center">
              <p className="font-hand text-4xl text-sage-700">Todavía no hay cierres</p>
              <p className="mt-2 text-sm text-carbon/50">Al cerrar la caja vas a guardar el total, los pedidos, los medios de pago y la hora exacta.</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {[...h.cierres].sort((a, b) => b.cerradoEn - a.cerradoEn).map((cierre) => (
                <motion.button whileHover={{ y: -3 }} key={cierre.id} onClick={() => setCierreViendo(cierre)} className="rounded-3xl bg-white p-5 text-left ring-1 ring-espresso/5 shadow-sm">
                  <div className="flex items-center justify-between"><span className="rounded-full bg-sage-100 px-3 py-1 text-[10px] font-semibold text-sage-800">CIERRE #{String(cierre.numero).padStart(2, '0')}</span><span>↗</span></div>
                  <p className="mt-4 font-display text-2xl font-semibold text-sage-800">{fmt(cierre.resumen.neto)}</p>
                  <p className="mt-1 text-sm text-carbon/55">{cierre.resumen.tickets} pedidos · {cierre.resumen.unidades} unidades</p>
                  <p className="mt-3 border-t border-espresso/5 pt-3 text-xs text-carbon/45">Cerrada el {fmtFechaHora(cierre.cerradoEn)}</p>
                </motion.button>
              ))}
            </div>
          )
        )}
      </div>

      <AnimatePresence>{ticketViendo && <TicketDetalle key="ticket" ticket={ticketViendo} onClose={() => setTicketViendo(null)} />}</AnimatePresence>
      <AnimatePresence>{cierreViendo && <CierreDetalle key="cierre-detalle" cierre={cierreViendo} onClose={() => setCierreViendo(null)} />}</AnimatePresence>
      <AnimatePresence>
        {confirmarCierre && (
          <Modal key="confirmar-cierre" onClose={() => setConfirmarCierre(false)} label="Confirmar cierre de caja" ancho="sm:max-w-md">
            <div className="px-6 pb-6 pt-8">
              <p className="font-hand text-4xl text-sage-700">¿Cerramos la caja?</p>
              <p className="mt-3 text-sm leading-relaxed text-carbon/65">Se guarda el resumen completo del turno y la caja actual vuelve a $ 0. Los tickets quedan disponibles en el historial de cierres.</p>
              <div className="mt-5 rounded-2xl bg-sage-900 p-4 text-crema">
                <div className="flex justify-between text-sm text-sage-200/75"><span>Tickets</span><span>{resumen.tickets}</span></div>
                <div className="mt-2 flex justify-between text-sm text-sage-200/75"><span>Descuentos</span><span>−{fmt(resumen.descuentos)}</span></div>
                <div className="mt-3 flex items-end justify-between border-t border-crema/15 pt-3"><span className="text-xs tracking-widest">TOTAL NETO</span><span className="font-display text-2xl font-semibold">{fmt(resumen.neto)}</span></div>
              </div>
              {ocupadas > 0 && <p className="mt-3 rounded-xl bg-caramelo/10 px-3 py-2 text-xs text-carbon/65">Hay {ocupadas} {ocupadas === 1 ? 'mesa abierta' : 'mesas abiertas'}. Sus pedidos seguirán abiertos; este cierre solo incluye los tickets ya cobrados.</p>}
              <p className="mt-3 text-xs text-carbon/45">Hora de cierre: {fmtFechaHora(Date.now())}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button onClick={() => setConfirmarCierre(false)} className="rounded-full bg-papel py-3 text-sm font-medium text-espresso/65">Cancelar</button>
                <button onClick={cerrar} aria-label="Confirmar cierre de caja" className="rounded-full bg-sage-800 py-3 font-display text-sm font-medium text-crema">Cerrar ahora</button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}
