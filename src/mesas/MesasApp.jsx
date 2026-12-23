import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  useMesas,
  totalMesa,
  cantItems,
  fmt,
  haceMin,
  fmtHora,
  resumenTickets,
} from "./useMesas.js";
import Modal from "./Modal.jsx";
import MesaPanel from "./MesaPanel.jsx";
import Caja from "./Caja.jsx";

const ESTADOS = {
  libre: { texto: "Libre", chip: "bg-sage-100 text-sage-700" },
  ocupada: { texto: "En curso", chip: "bg-crema/15 text-crema" },
  cobrando: { texto: "Cuenta", chip: "bg-espresso/20 text-crema" },
};

function MesaCard({ mesa, onAbrir }) {
  const total = totalMesa(mesa);
  const n = cantItems(mesa);
  const estilos =
    mesa.estado === "libre"
      ? "bg-white ring-espresso/10 text-espresso"
      : mesa.estado === "cobrando"
        ? "bg-caramelo ring-caramelo text-crema"
        : "bg-sage-800 ring-sage-800 text-crema";

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onAbrir(mesa.id)}
      className={`relative min-h-36 overflow-hidden rounded-3xl p-4 text-left ring-1 shadow-sm transition-shadow hover:shadow-xl ${estilos}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-medium tracking-widest opacity-50">
          MESA
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[9px] font-semibold tracking-wide ${ESTADOS[mesa.estado].chip}`}
        >
          {ESTADOS[mesa.estado].texto}
        </span>
      </div>
      <p className="mt-1 font-display text-4xl font-light">
        {String(mesa.id).padStart(2, "0")}
      </p>
      {mesa.estado === "libre" ? (
        <div className="mt-4 flex items-center justify-between text-xs font-medium text-sage-700">
          <span>Abrir mesa</span>
          <span className="text-lg">+</span>
        </div>
      ) : (
        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <p className="font-display text-xl font-semibold">{fmt(total)}</p>
            <p className="mt-0.5 text-[11px] opacity-65">
              {n} {n === 1 ? "producto" : "productos"}
            </p>
          </div>
          <span className="text-[10px] opacity-60">
            {mesa.estado === "cobrando"
              ? "Por cobrar"
              : haceMin(mesa.abiertaEn)}
          </span>
        </div>
      )}
    </motion.button>
  );
}

function ActividadReciente({ caja, verCaja }) {
  if (caja.length === 0) return null;
  const ultimos = [...caja].sort((a, b) => b.hora - a.hora).slice(0, 3);
  return (
    <div className="mt-8 rounded-3xl bg-white p-5 ring-1 ring-espresso/5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-carbon/45">
            ACTIVIDAD RECIENTE
          </p>
          <h3 className="mt-1 font-display text-xl font-light">
            Últimos cobros
          </h3>
        </div>
        <button
          onClick={verCaja}
          className="text-xs font-medium text-sage-700 underline decoration-sage-300 underline-offset-4"
        >
          Ver toda la caja
        </button>
      </div>
      <div className="mt-3 divide-y divide-espresso/5">
        {ultimos.map((ticket) => (
          <div key={ticket.id} className="flex items-center gap-3 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-100 font-display text-xs font-semibold text-sage-800">
              M{ticket.mesa}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                Ticket #{String(ticket.numero).padStart(3, "0")}
              </p>
              <p className="text-xs text-carbon/45">
                {fmtHora(ticket.hora)} · {ticket.medio}
              </p>
            </div>
            <span className="font-display font-semibold text-sage-800">
              {fmt(ticket.total)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MesasApp() {
  const h = useMesas();
  const [vista, setVista] = useState("salon");
  const [filtro, setFiltro] = useState("todas");
  const [abierta, setAbierta] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmarReset, setConfirmarReset] = useState(false);
  const [ahora, setAhora] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  const mesa = h.mesas.find((m) => m.id === abierta) || null;
  const resumen = resumenTickets(h.caja);
  const ocupadas = h.mesas.filter((m) => m.estado !== "libre").length;
  const consumoAbierto = h.mesas.reduce((sum, m) => sum + totalMesa(m), 0);
  const filtradas = h.mesas.filter(
    (m) =>
      filtro === "todas" ||
      (filtro === "libres"
        ? m.estado === "libre"
        : filtro === "cuenta"
          ? m.estado === "cobrando"
          : m.estado === "ocupada"),
  );
  const conteos = {
    todas: h.mesas.length,
    ocupadas: h.mesas.filter((m) => m.estado === "ocupada").length,
    cuenta: h.mesas.filter((m) => m.estado === "cobrando").length,
    libres: h.mesas.filter((m) => m.estado === "libre").length,
  };
  const fechaTextoRaw = new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(ahora));
  const fechaTexto =
    fechaTextoRaw.charAt(0).toUpperCase() + fechaTextoRaw.slice(1);

  const avisar = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };
  const onCobrada = (ticket) =>
    avisar(
      `Mesa ${ticket.mesa} cobrada · ${fmt(ticket.total)}${ticket.descuento?.monto ? " · descuento aplicado" : ""}`,
    );

  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-800 font-display text-sm text-crema">
            P
          </span>
          <div>
            <p className="font-display text-sm font-medium tracking-[0.22em]">
              PAUSA
            </p>
            <p className="text-[10px] text-carbon/45">OPERACIÓN DEL LOCAL</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-xl font-light tabular-nums">
            {fmtHora(ahora)}
          </p>
          <p className="text-[11px] text-carbon/45">{fechaTexto}</p>
        </div>
      </div>

      <section className="relative mt-5 overflow-hidden rounded-[30px] bg-sage-900 p-5 text-crema shadow-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-crema/10" />
        <div className="pointer-events-none absolute -right-4 -top-12 h-40 w-40 rounded-full border border-crema/10" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs text-sage-200/75">
              <motion.span
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-sage-300"
              />
              Servicio en curso
            </p>
            <h1 className="mt-2 font-display text-3xl font-light sm:text-4xl">
              Salón &amp; caja
            </h1>
            <p className="mt-1 text-sm text-sage-200/60">
              Todo el servicio, en una sola pantalla.
            </p>
          </div>
        </div>
        <div className="relative mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              valor: `${ocupadas}/${h.mesas.length}`,
              label: "MESAS ACTIVAS",
              detalle: `${conteos.cuenta} por cobrar`,
            },
            {
              valor: fmt(consumoAbierto),
              label: "CONSUMO ABIERTO",
              detalle: "en mesas ahora",
            },
            {
              valor: fmt(resumen.neto),
              label: "COBRADO NETO",
              detalle: `${resumen.tickets} tickets`,
            },
            {
              valor: resumen.descuentos
                ? `−${fmt(resumen.descuentos)}`
                : fmt(0),
              label: "DESCUENTOS",
              detalle: "del turno",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-crema/10 bg-crema/[0.06] px-4 py-3 backdrop-blur-sm"
            >
              <p className="font-display text-xl font-semibold sm:text-2xl">
                {stat.valor}
              </p>
              <p className="mt-1 text-[9px] font-medium tracking-widest text-sage-200/70">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[10px] text-sage-200/45">
                {stat.detalle}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-papel p-1 ring-1 ring-espresso/5">
          {[
            { id: "salon", nombre: "Salón" },
            { id: "caja", nombre: `Caja · ${resumen.tickets}` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setVista(tab.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${vista === tab.id ? "text-crema" : "text-espresso/55"}`}
            >
              {vista === tab.id && (
                <motion.span
                  layoutId="vista-operacion"
                  className="absolute inset-0 rounded-full bg-sage-800"
                  transition={{
                    type: "spring",
                    bounce: 0.15,
                    visualDuration: 0.35,
                  }}
                />
              )}
              <span className="relative z-10">{tab.nombre}</span>
            </button>
          ))}
        </div>
        <button
          onClick={() => setConfirmarReset(true)}
          className="rounded-full px-3 py-2 text-xs text-carbon/40 transition hover:bg-papel hover:text-carbon"
        >
          Reiniciar demo
        </button>
      </div>

      {vista === "salon" ? (
        <motion.div
          key="salon"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            {[
              ["todas", "Todas"],
              ["ocupadas", "En curso"],
              ["cuenta", "Para cobrar"],
              ["libres", "Libres"],
            ].map(([id, nombre]) => (
              <button
                key={id}
                onClick={() => setFiltro(id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${filtro === id ? "border-sage-700 bg-sage-800 text-crema" : "border-espresso/10 bg-white text-espresso/55 hover:bg-sage-100"}`}
              >
                {nombre}{" "}
                <span
                  className={`ml-1 ${filtro === id ? "text-sage-200" : "text-carbon/35"}`}
                >
                  {conteos[id]}
                </span>
              </button>
            ))}
          </div>
          <motion.div
            layout
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          >
            {filtradas.map((m) => (
              <MesaCard key={m.id} mesa={m} onAbrir={setAbierta} />
            ))}
          </motion.div>
          {filtradas.length === 0 && (
            <div className="mt-4 rounded-3xl bg-papel/60 py-12 text-center text-sm text-carbon/50">
              No hay mesas en este estado.
            </div>
          )}
          <ActividadReciente caja={h.caja} verCaja={() => setVista("caja")} />
        </motion.div>
      ) : (
        <motion.div
          key="caja"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5"
        >
          <Caja h={h} avisar={avisar} />
        </motion.div>
      )}

      <AnimatePresence>
        {mesa && (
          <MesaPanel
            key="mesa-panel"
            mesa={mesa}
            h={h}
            onClose={() => setAbierta(null)}
            onCobrada={onCobrada}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {confirmarReset && (
          <Modal
            key="reset"
            onClose={() => setConfirmarReset(false)}
            label="Reiniciar demo"
            ancho="sm:max-w-sm"
          >
            <div className="px-6 pb-6 pt-8 text-center">
              <p className="font-hand text-4xl text-sage-700">
                ¿Empezar de cero?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-carbon/60">
                Se borran las mesas abiertas, los tickets y todos los cierres
                guardados. Esta acción no se puede deshacer.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setConfirmarReset(false)}
                  className="rounded-full bg-papel py-3 text-sm font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    h.reiniciar();
                    setConfirmarReset(false);
                    setVista("salon");
                    avisar("Demo reiniciada");
                  }}
                  className="rounded-full bg-caramelo py-3 text-sm font-medium text-crema"
                >
                  Reiniciar
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 25, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 15, x: "-50%" }}
            className="fixed bottom-24 left-1/2 z-[70] max-w-[calc(100vw-2rem)] rounded-full bg-espresso px-6 py-3 text-center text-sm font-medium text-crema shadow-xl"
          >
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
