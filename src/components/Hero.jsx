import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

const contenedor = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.35 } },
}

const linea = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const videoEscala = useTransform(scrollYProgress, [0, 0.9], [1, 1.38])
  const videoY = useTransform(scrollYProgress, [0, 0.9], ['0%', '-4%'])
  const videoOpacidad = useTransform(scrollYProgress, [0.68, 0.92], [1, 0])
  const tituloX = useTransform(scrollYProgress, [0.12, 0.62], ['0%', '60vw'])
  const tituloIzquierdaX = useTransform(() => `calc(${tituloX.get()} * -1)`)
  const contenidoY = useTransform(scrollYProgress, [0, 0.3], [0, -40])
  const contenidoOpacidad = useTransform(scrollYProgress, [0.3, 0.48], [1, 0])
  const overlayOpacidad = useTransform(scrollYProgress, [0.18, 0.3], [1, 0])
  const pistaOpacidad = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  const contenidoPointer = useTransform(scrollYProgress, [0.46, 0.48], ['auto', 'none'])
  const revelacionOpacidad = useTransform(scrollYProgress, [0.68, 0.9], [0, 1])
  const revelacionEscala = useTransform(scrollYProgress, [0.68, 0.9], [0.94, 1])

  return (
    <div ref={ref} className={reduceMotion ? 'relative' : 'relative h-[160svh]'}>
      <header className={`relative isolate min-h-[92svh] overflow-hidden bg-sage-900 ${reduceMotion ? '' : 'sticky top-0 h-[92svh]'}`}>
        {!reduceMotion && (
          <motion.div
            style={{ opacity: revelacionOpacidad, scale: revelacionEscala }}
            className="absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center text-crema"
          >
            <p className="font-hand text-3xl text-sage-300 sm:text-4xl">Los que siempre vuelven</p>
            <h2 className="mt-1 font-display text-4xl font-light tracking-tight sm:text-6xl">Favoritos de la casa</h2>
            <p className="mt-4 text-[10px] font-medium tracking-[0.25em] text-crema/45 sm:text-xs">DESLIZÁ PARA DESCUBRIRLOS</p>
          </motion.div>
        )}

        <motion.div
          data-hero-video
          className="absolute inset-0 z-[1] overflow-hidden"
          style={{
            scale: reduceMotion ? 1 : videoEscala,
            y: reduceMotion ? 0 : videoY,
            opacity: reduceMotion ? 1 : videoOpacidad,
          }}
        >
          {reduceMotion ? (
            <img src="/video/matcha-poster.jpg" alt="Matcha siendo vertido sobre leche" className="h-full w-full object-cover" />
          ) : (
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/video/matcha-poster.jpg"
              aria-label="Matcha verde siendo vertido en cámara lenta sobre un vaso de leche"
            >
              <source src="/video/matcha-hero.mp4" type="video/mp4" />
            </video>
          )}
        </motion.div>

        <motion.div
          style={{ opacity: reduceMotion ? 1 : overlayOpacidad }}
          className="pointer-events-none absolute inset-0 z-[2] bg-espresso/35 lg:bg-gradient-to-r lg:from-sage-900/75 lg:via-sage-900/30 lg:to-espresso/25"
        />
        <motion.div
          style={{ opacity: reduceMotion ? 1 : overlayOpacidad }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-crema to-transparent lg:hidden"
        />

        <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-[1400px] items-center px-6 pb-24 pt-20 sm:px-10">
          <motion.div
            variants={contenedor}
            initial="hidden"
            animate="visible"
            style={{
              y: reduceMotion ? 0 : contenidoY,
              opacity: reduceMotion ? 1 : contenidoOpacidad,
              pointerEvents: reduceMotion ? 'auto' : contenidoPointer,
            }}
            className="w-full text-center lg:max-w-[54%] lg:text-left"
          >
            <motion.div variants={linea} className="flex items-center justify-center gap-3 lg:justify-start">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-crema/30 font-display text-sm text-crema">
                P
              </span>
              <p className="text-xs font-medium tracking-[0.24em] text-crema/70">
                COFFEE &amp; BAKERY <span className="mx-2 text-crema/35">/</span> RÍO GALLEGOS
              </p>
            </motion.div>

            <h1
              aria-label="PAUSA"
              className="mt-7 flex justify-center gap-[0.08em] overflow-hidden font-display text-[clamp(3.5rem,15vw,8.5rem)] font-light leading-none text-crema lg:justify-start"
            >
              {[
                { texto: 'PAU', salida: tituloIzquierdaX },
                { texto: 'SA', salida: tituloX },
              ].map((grupo, grupoIndex) => (
                <motion.span key={grupo.texto} style={{ x: reduceMotion ? 0 : grupo.salida }} className="flex">
                  {grupo.texto.split('').map((letra, index) => (
                    <motion.span
                      key={`${grupo.texto}-${index}`}
                      aria-hidden="true"
                      className="inline-block"
                      variants={{
                        hidden: { y: '110%' },
                        visible: { y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      {letra}
                    </motion.span>
                  ))}
                </motion.span>
              ))}
            </h1>

            <motion.p variants={linea} className="mt-4 font-hand text-4xl text-crema/95 sm:text-5xl">
              La pausa que tu día necesita
            </motion.p>

            <motion.p variants={linea} className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-crema/75 sm:text-base lg:mx-0">
              Café de especialidad, pastelería artesanal y algo rico para bajar el ritmo.
            </motion.p>

            <motion.div variants={linea} className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
              <motion.a
                href="#favoritos"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 rounded-full bg-crema px-7 py-3.5 text-sm font-semibold text-sage-900 shadow-xl shadow-espresso/15"
              >
                Explorar la carta
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14m0 0 6-6m-6 6-6-6" />
                </svg>
              </motion.a>
              <div className="text-crema/75">
                <p className="flex items-center justify-center gap-2 text-sm lg:justify-start">
                  <span className="h-2 w-2 rounded-full bg-sage-300" />
                  Lun a Sáb · 14 a 20 h
                </p>
                <p className="mt-1 text-xs text-crema/50">Av. Kirchner 1225</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#favoritos"
          initial={{ x: 45 }}
          animate={{ x: 0 }}
          style={{ opacity: reduceMotion ? 1 : contenidoOpacidad, pointerEvents: reduceMotion ? 'auto' : contenidoPointer }}
          transition={{ delay: 1.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -5 }}
          className="absolute bottom-10 right-10 z-20 hidden w-[330px] items-center gap-4 rounded-[28px] border border-crema/20 bg-crema/10 p-3 text-crema shadow-2xl backdrop-blur-xl lg:flex"
        >
          <img src="/img/f06-matcha-oatly.jpg" alt="Matcha PAUSA" className="h-20 w-20 rounded-2xl object-cover" />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-crema/65">El favorito de la casa</p>
            <p className="mt-1 font-display text-lg font-medium">Matcha PAUSA</p>
            <p className="mt-0.5 text-sm text-crema/75">$ 14.000</p>
          </div>
          <span className="pr-2 text-xl">↗</span>
        </motion.a>

        <motion.div
          style={{ opacity: reduceMotion ? 1 : pistaOpacidad }}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center text-espresso/55 lg:left-10 lg:translate-x-0 lg:text-crema/50"
        >
          <p className="text-[10px] font-medium tracking-[0.25em]">DESLIZÁ PARA DESCUBRIR</p>
          <motion.svg
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mt-2 h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 4v16m0 0 6-6m-6 6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </header>
    </div>
  )
}
