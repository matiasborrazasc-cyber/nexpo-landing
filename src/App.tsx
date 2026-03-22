import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useLanguage } from './i18n/LanguageContext'
import { LanguageSelector } from './components/LanguageSelector'
import './App.css'

function RotatingWord() {
  const { t } = useLanguage()
  const words = t.hero.rotatingWords
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length)
    }, 2500)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span className="hero-rotating">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="hero-word-gradient"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3000' : '')

const OBJECTIVES_IMAGES = ['/app-phone-1.png', '/app-phone-2.png', '/app-phone-3.png']

function App() {
  const { t, lang } = useLanguage()
  const appSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLElement>(null)
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [objectivesHover, setObjectivesHover] = useState<number | null>(null)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [navOpen, setNavOpen] = useState(false)

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
    setNavOpen(false)
  }

  useEffect(() => {
    document.title = t.pageTitle
  }, [lang, t.pageTitle])

  const { scrollYProgress } = useScroll({
    target: appSectionRef,
    offset: ['start end', 'center center'],
  })

  const phoneLeftX = useTransform(scrollYProgress, [0, 0.6], [0, -40])
  const phoneRightX = useTransform(scrollYProgress, [0, 0.6], [0, 40])
  const phoneCenterY = useTransform(scrollYProgress, [0, 0.6], [-30, -5])
  const phoneLeftRotateY = useTransform(scrollYProgress, [0, 0.6], [-18, -4])
  const phoneRightRotateY = useTransform(scrollYProgress, [0, 0.6], [18, 4])
  const phoneScale = useTransform(scrollYProgress, [0, 0.6], [1.08, 1.02])

  return (
    <>
      <nav className="nav">
        <div className="nav-left">
          <a href="#" className="nav-logo">NEXPO</a>
        </div>
        <div className="nav-actions">
          <LanguageSelector />
          <button className="btn-ghost">{t.nav.iniciarSesion}</button>
          <button className="btn-ghost" onClick={scrollToForm}>{t.nav.agendarDemo}</button>
          <button className="btn-primary btn-iridescent" onClick={scrollToForm}>{t.nav.registrarse}</button>
        </div>
        <button
          className="nav-hamburger"
          onClick={() => setNavOpen(!navOpen)}
          aria-label={navOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={navOpen}
        >
          <span className={navOpen ? 'open' : ''} />
          <span className={navOpen ? 'open' : ''} />
          <span className={navOpen ? 'open' : ''} />
        </button>
      </nav>
      <div className={`nav-overlay ${navOpen ? 'nav-overlay-visible' : ''}`} onClick={() => setNavOpen(false)} aria-hidden={!navOpen} />
      <div className={`nav-mobile ${navOpen ? 'nav-mobile-visible' : ''}`}>
        <div className="nav-mobile-content">
          <LanguageSelector />
          <button className="btn-ghost" onClick={() => setNavOpen(false)}>{t.nav.iniciarSesion}</button>
          <button className="btn-ghost" onClick={scrollToForm}>{t.nav.agendarDemo}</button>
          <button className="btn-primary btn-iridescent" onClick={scrollToForm}>{t.nav.registrarse}</button>
        </div>
      </div>

      <section className="hero">
        <h1 className="hero-headline">
          {t.hero.title}
          <span className="line2"><RotatingWord /></span>
        </h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <button className="btn-primary btn-iridescent" onClick={scrollToForm}>{t.hero.empezar}</button>
      </section>

      {/* App screens + logos - phones entre negro y blanco */}
      <section className="app-section" ref={appSectionRef}>
        <div className="phones-bridge">
          <div className="phones-container">
          <motion.div
            className="phone-frame left"
            style={{
              x: phoneLeftX,
              rotateY: phoneLeftRotateY,
              rotateZ: -4,
              y: 20,
            }}
          >
            <div className="screen">
              <img src="/app-phone-1.png" alt={t.phone1.title} className="phone-screen-img" />
            </div>
          </motion.div>

          <motion.div
            className="phone-frame center"
            style={{
              scale: phoneScale,
              y: phoneCenterY,
            }}
          >
            <div className="screen">
              <img src="/app-phone-2.png" alt={t.phone2.title} className="phone-screen-img" />
            </div>
          </motion.div>

          <motion.div
            className="phone-frame right"
            style={{
              x: phoneRightX,
              rotateY: phoneRightRotateY,
              rotateZ: 4,
              y: 20,
            }}
          >
            <div className="screen">
              <img src="/app-phone-3.png" alt={t.phone3.title} className="phone-screen-img" />
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Plataforma Digital - Eventos B2B, corporativos, consumidores */}
      <section className="platform-section platform-section-overlap">
        <p className="platform-subtitle">{t.platformSection.subtitle}</p>
        <h2 className="platform-title">{t.platformSection.title}</h2>
        <div className="platform-cards">
          <div className="platform-card platform-card-left">
            <div className="platform-card-bg" />
            <span>{t.platformSection.b2b}</span>
          </div>
          <div className="platform-card platform-card-center">
            <div className="platform-card-bg" />
            <span>{t.platformSection.corporativos}</span>
          </div>
          <div className="platform-card platform-card-right">
            <div className="platform-card-bg" />
            <span>{t.platformSection.consumidores}</span>
          </div>
        </div>
      </section>

      {/* Logra todos tus objetivos */}
      <section className="objectives-section">
        <h2 className="objectives-title">{t.objectivesSection.title}</h2>
        <div className="objectives-grid">
          <div className="objectives-mockup">
            <div className="objectives-mockup-image">
              <AnimatePresence mode="wait">
                <motion.div
                  key={objectivesHover ?? -1}
                  className="objectives-mockup-image-inner"
                  style={{ backgroundImage: `url(${OBJECTIVES_IMAGES[objectivesHover ?? 1]})` }}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
              </AnimatePresence>
            </div>
          </div>
          <div className="objectives-cards">
            <div
              className="objective-card"
              onMouseEnter={() => setObjectivesHover(0)}
              onMouseLeave={() => setObjectivesHover(null)}
            >
              <h3>{t.objectivesSection.card1Title}</h3>
              <p>{t.objectivesSection.card1Desc}</p>
            </div>
            <div
              className="objective-card"
              onMouseEnter={() => setObjectivesHover(1)}
              onMouseLeave={() => setObjectivesHover(null)}
            >
              <h3>{t.objectivesSection.card2Title}</h3>
              <p>{t.objectivesSection.card2Desc}</p>
            </div>
            <div
              className="objective-card"
              onMouseEnter={() => setObjectivesHover(2)}
              onMouseLeave={() => setObjectivesHover(null)}
            >
              <h3>{t.objectivesSection.card3Title}</h3>
              <p>{t.objectivesSection.card3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Personalización Avanzada */}
      <section className="personalization-section">
        <div className="personalization-content">
          <h2 className="personalization-title">{t.personalizationSection.title}</h2>
          <p className="personalization-desc">{t.personalizationSection.desc}</p>
          <button className="btn-personalization btn-iridescent" onClick={scrollToForm}>{t.personalizationSection.agendarDemo}</button>
        </div>
        <div className="personalization-phone">
          <img src="/app-phone-2.png" alt="App personalizada Nexpo" className="personalization-phone-img" />
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="faq-section">
        <h2 className="faq-title">{t.faq.title}</h2>
        <div className="faq-list">
          {t.faq.items.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${faqOpen === i ? 'faq-item-open' : ''}`}
              onClick={() => setFaqOpen(faqOpen === i ? null : i)}
            >
              <div className="faq-question">
                <span>{item.q}</span>
                <span className="faq-icon">{faqOpen === i ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-form-section" ref={formRef}>
        <h2 className="form-title">{t.form.title}</h2>
        <form
          className="contact-form"
          onSubmit={async (e) => {
            e.preventDefault()
            if (!API_URL || formStatus === 'loading') return
            const form = e.currentTarget
            const data = {
              nombre: (form.nombre as HTMLInputElement).value,
              apellido: (form.apellido as HTMLInputElement).value,
              telefono: (form.telefono as HTMLInputElement).value,
              email: (form.email as HTMLInputElement).value,
              descripcion: (form.descripcion as HTMLTextAreaElement).value,
            }
            setFormStatus('loading')
            try {
              const res = await fetch(`${API_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
              })
              const json = await res.json()
              if (json.success) {
                setFormStatus('success')
                form.reset()
              } else {
                setFormStatus('error')
              }
            } catch {
              setFormStatus('error')
            }
          }}
        >
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="nombre">{t.form.nombre}</label>
              <input id="nombre" name="nombre" type="text" required disabled={formStatus === 'loading'} />
            </div>
            <div className="form-field">
              <label htmlFor="apellido">{t.form.apellido}</label>
              <input id="apellido" name="apellido" type="text" required disabled={formStatus === 'loading'} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="telefono">{t.form.telefono}</label>
              <input id="telefono" name="telefono" type="tel" required disabled={formStatus === 'loading'} />
            </div>
            <div className="form-field">
              <label htmlFor="email">{t.form.email}</label>
              <input id="email" name="email" type="email" required disabled={formStatus === 'loading'} />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="descripcion">{t.form.descripcion}</label>
            <textarea id="descripcion" name="descripcion" rows={4} required disabled={formStatus === 'loading'} />
          </div>
          {formStatus === 'success' && <p className="form-message form-message-success">{t.form.exito}</p>}
          {formStatus === 'error' && <p className="form-message form-message-error">{t.form.error}</p>}
          <button type="submit" className="btn-purple btn-form-submit" disabled={formStatus === 'loading'}>
            {formStatus === 'loading' ? t.form.enviando : t.form.enviar}
          </button>
        </form>
      </section>
    </>
  )
}

export default App
