import { useEffect, useState } from 'react'

const KEY = 'pausa-mesas-v1'
export const N_MESAS = 12

const mesasIniciales = () =>
  Array.from({ length: N_MESAS }, (_, i) => ({
    id: i + 1,
    estado: 'libre', // libre | ocupada | cobrando
    items: [],       // [{ nombre, precio, cant }]
    abiertaEn: null,
  }))

const leer = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const normalizarTicket = (t, index) => ({
  ...t,
  id: t.id || `legacy-${t.hora || index}`,
  numero: t.numero || index + 1,
  items: Array.isArray(t.items) ? t.items : [],
  subtotal: t.subtotal ?? t.total ?? 0,
  descuento: t.descuento || { tipo: 'ninguno', valor: 0, monto: 0 },
  total: t.total ?? 0,
  medio: t.medio || 'Efectivo',
  hora: t.hora || Date.now(),
})

export function useMesas() {
  const [mesas, setMesas] = useState(() => leer(KEY, mesasIniciales()))
  const [caja, setCaja] = useState(() => leer(KEY + '-caja', []).map(normalizarTicket))
  const [cierres, setCierres] = useState(() =>
    leer(KEY + '-cierres', []).map((c) => ({
      ...c,
      tickets: (c.tickets || []).map(normalizarTicket),
    })),
  )

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(mesas)) }, [mesas])
  useEffect(() => { localStorage.setItem(KEY + '-caja', JSON.stringify(caja)) }, [caja])
  useEffect(() => { localStorage.setItem(KEY + '-cierres', JSON.stringify(cierres)) }, [cierres])

  const abrir = (id) =>
    setMesas((ms) => ms.map((m) => (m.id === id ? { ...m, estado: 'ocupada', items: [], abiertaEn: Date.now() } : m)))

  const liberar = (id) =>
    setMesas((ms) => ms.map((m) => (m.id === id ? { ...m, estado: 'libre', items: [], abiertaEn: null } : m)))

  const agregar = (id, nombre, precio) =>
    setMesas((ms) =>
      ms.map((m) => {
        if (m.id !== id) return m
        const items = [...m.items]
        const i = items.findIndex((x) => x.nombre === nombre)
        if (i >= 0) items[i] = { ...items[i], cant: items[i].cant + 1 }
        else items.push({ nombre, precio, cant: 1 })
        return { ...m, items, estado: 'ocupada' }
      }),
    )

  const quitar = (id, nombre) =>
    setMesas((ms) =>
      ms.map((m) => {
        if (m.id !== id) return m
        const items = m.items
          .map((x) => (x.nombre === nombre ? { ...x, cant: x.cant - 1 } : x))
          .filter((x) => x.cant > 0)
        return { ...m, items }
      }),
    )

  const pedirCuenta = (id) =>
    setMesas((ms) => ms.map((m) => (m.id === id ? { ...m, estado: 'cobrando' } : m)))

  const editar = (id) =>
    setMesas((ms) => ms.map((m) => (m.id === id ? { ...m, estado: 'ocupada' } : m)))

  const cobrar = (id, medio, descuento = { tipo: 'ninguno', valor: 0 }) => {
    const mesa = mesas.find((m) => m.id === id)
    if (!mesa || mesa.items.length === 0) return null

    const items = mesa.items.map((item) => ({ ...item }))
    const subtotal = totalMesa(mesa)
    const monto = montoDescuento(subtotal, descuento)
    const ticketsAnteriores = caja.length + cierres.reduce((sum, c) => sum + c.tickets.length, 0)
    const ticket = {
      id: `T${Date.now().toString(36)}`,
      numero: ticketsAnteriores + 1,
      mesa: id,
      items,
      subtotal,
      descuento: { ...descuento, monto },
      total: subtotal - monto,
      medio,
      hora: Date.now(),
    }

    setCaja((c) => [...c, ticket])
    liberar(id)
    return ticket
  }

  const cerrarCaja = () => {
    if (caja.length === 0) return null
    const cierre = {
      id: `C${Date.now().toString(36)}`,
      numero: cierres.length + 1,
      cerradoEn: Date.now(),
      tickets: caja,
      resumen: resumenTickets(caja),
    }
    setCierres((cs) => [...cs, cierre])
    setCaja([])
    return cierre
  }

  const reiniciar = () => {
    setMesas(mesasIniciales())
    setCaja([])
    setCierres([])
  }

  return { mesas, caja, cierres, abrir, liberar, agregar, quitar, pedirCuenta, editar, cobrar, cerrarCaja, reiniciar }
}

export const totalMesa = (m) => m.items.reduce((s, i) => s + i.precio * i.cant, 0)
export const cantItems = (m) => m.items.reduce((s, i) => s + i.cant, 0)

export function montoDescuento(subtotal, descuento = { tipo: 'ninguno', valor: 0 }) {
  const valor = Math.max(0, Number(descuento.valor) || 0)
  if (descuento.tipo === 'porcentaje') return Math.round(subtotal * Math.min(valor, 100) / 100)
  if (descuento.tipo === 'monto') return Math.min(valor, subtotal)
  return 0
}

export function resumenTickets(tickets) {
  const medios = {}
  const productosMap = {}
  let subtotal = 0
  let descuentos = 0
  let neto = 0
  let unidades = 0

  for (const ticket of tickets) {
    subtotal += ticket.subtotal
    descuentos += ticket.descuento?.monto || 0
    neto += ticket.total
    medios[ticket.medio] = medios[ticket.medio] || { tickets: 0, total: 0 }
    medios[ticket.medio].tickets += 1
    medios[ticket.medio].total += ticket.total

    for (const item of ticket.items) {
      unidades += item.cant
      productosMap[item.nombre] = productosMap[item.nombre] || { nombre: item.nombre, cant: 0, total: 0 }
      productosMap[item.nombre].cant += item.cant
      productosMap[item.nombre].total += item.precio * item.cant
    }
  }

  return {
    tickets: tickets.length,
    subtotal,
    descuentos,
    neto,
    promedio: tickets.length ? Math.round(neto / tickets.length) : 0,
    unidades,
    medios,
    productos: Object.values(productosMap).sort((a, b) => b.cant - a.cant || b.total - a.total),
  }
}

export const fmt = (n) => '$ ' + Math.round(n || 0).toLocaleString('es-AR')

export const haceMin = (ts) => {
  if (!ts) return ''
  const min = Math.max(1, Math.round((Date.now() - ts) / 60000))
  return min === 1 ? '1 min' : `${min} min`
}

export const fmtHora = (ts) =>
  new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit' }).format(new Date(ts))

export const fmtFecha = (ts) =>
  new Intl.DateTimeFormat('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(ts))

export const fmtFechaHora = (ts) => `${fmtFecha(ts)} · ${fmtHora(ts)}`

export const textoDescuento = (d) => {
  if (!d || !d.monto) return 'Sin descuento'
  if (d.tipo === 'porcentaje') return `${d.valor}% · −${fmt(d.monto)}`
  if (d.tipo === 'monto') return `Monto fijo · −${fmt(d.monto)}`
  return `−${fmt(d.monto)}`
}
