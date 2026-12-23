export default function Footer() {
  return (
    <footer>
      <div className="relative flex h-72 items-center justify-center overflow-hidden">
        <img src="/img/f10-cartel.jpg" alt="Cartel de PAUSA" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-espresso/45" />
        <div className="relative text-center">
          <p className="font-hand text-4xl text-crema sm:text-5xl">La pausa</p>
          <p className="mt-1 font-display text-xs font-medium tracking-[0.45em] text-crema/90">
            QUE TU DÍA NECESITA
          </p>
        </div>
      </div>

      <div className="bg-sage-900 px-6 py-10 text-sage-100">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-light tracking-[0.25em]">PAUSA</p>
            <p className="mt-2 text-xs text-sage-200/70">Coffee &amp; Bakery · by Gaby Cakes</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.3em] text-sage-300">HORARIOS</p>
            <p className="mt-2 text-sm">Lunes a sábados · 14 a 20 h</p>
            <p className="text-sm text-sage-200/70">Domingos cerrado</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-[0.3em] text-sage-300">ENCONRANOS</p>
            <p className="mt-2 text-sm">Av. Pres. Dr. Néstor Kirchner 1225, Río Gallegos</p>
            <a
              href="https://www.instagram.com/pausa_patagonia/"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-sm underline decoration-sage-400 underline-offset-4 transition hover:text-crema"
            >
              @pausa_patagonia
            </a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-5xl text-right text-[10px] text-sage-200/40">
          carta digital · v0.1
        </p>
      </div>
    </footer>
  )
}
