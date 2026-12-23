import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import Hero from './components/Hero.jsx'
import Barra from './components/Barra.jsx'
import Favoritos from './components/Favoritos.jsx'
import Carta from './components/Carta.jsx'
import Ficha from './components/Ficha.jsx'
import Footer from './components/Footer.jsx'
import MesasApp from './mesas/MesasApp.jsx'

export default function App() {
  const [vista, setVista] = useState('carta')

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh">
        {vista === 'carta' ? <CartaView /> : <MesasView />}

        <motion.button
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setVista((v) => (v === 'carta' ? 'mesas' : 'carta'))}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-espresso px-5 py-3.5 font-display text-xs font-medium tracking-widest text-crema shadow-xl"
        >
          {vista === 'carta' ? (
            <>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              PANEL DE MESAS
            </>
          ) : (
            '← VER CARTA'
          )}
        </motion.button>
      </div>
    </MotionConfig>
  )
}

function ProgresoLectura() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return <motion.div className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-caramelo" style={{ scaleX }} />
}

function CartaView() {
  const [q, setQ] = useState('')
  const [item, setItem] = useState(null)
  return (
    <>
      <ProgresoLectura />
      <Hero />
      <Barra q={q} setQ={setQ} />
      {!q && <Favoritos onSelect={setItem} />}
      <Carta q={q} onSelect={setItem} />
      <Footer />
      <AnimatePresence>
        {item && <Ficha key={item.nombre} item={item} onClose={() => setItem(null)} />}
      </AnimatePresence>
    </>
  )
}

function MesasView() {
  return (
    <div className="min-h-dvh bg-crema">
      <div className="h-1.5 bg-sage-800" />
      <MesasApp />
    </div>
  )
}
