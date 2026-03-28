import { useEffect, useState } from 'react'
import './App.css'

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1800&q=80',
    alt: 'Ensalada peruana',
  },
  {
    src: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1800&q=80',
    alt: 'Pasta servida en plato',
  },
  {
    src: 'https://images.unsplash.com/photo-1619894991209-9f9694be045a?auto=format&fit=crop&w=1800&q=80',
    alt: 'Plato de cocina peruana',
  },
]

const locales = [
  {
    name: 'Jockey Plaza',
    address: 'C.C. Jockey Plaza - Local 801, Surco',
    img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'El Polo',
    address: 'Av. El Polo 695, Surco',
    img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Chacarilla',
    address: 'Av. Primavera 256, Surco',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'San Miguel',
    address: 'C.C. Plaza San Miguel, Local 258',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'San Isidro',
    address: 'Pancho Fierro 115, San Isidro',
    img: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Salaverry',
    address: 'Av. Salaverry 2370, Jesus Maria',
    img: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1000&q=80',
  },
]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, setRoute] = useState(window.location.hash || '#/')
  const [localeStart, setLocaleStart] = useState(0)
  const [localeDirection, setLocaleDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.2 }
    )

    const animated = document.querySelectorAll('.reveal')
    animated.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || '#/')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = 'SALEM'
  }, [])

  const visibleLocales = Array.from({ length: 4 }, (_, idx) => {
    return locales[(localeStart + idx) % locales.length]
  })

  const handleLocaleNav = (direction) => {
    setLocaleDirection(direction)
    setLocaleStart((prev) => (prev + direction + locales.length) % locales.length)
  }

  if (route === '#/locales') {
    return (
      <div className="page">
        <header className="topbar">
          <div className="brand brand-text">SALEM</div>
          <nav className="open">
            <a href="#/">Inicio</a>
            <a href="#/locales">Locales</a>
            <a href="#/contacto">Reservas</a>
          </nav>
        </header>

        <section className="locales-hero reveal is-visible">
          <div className="locales-title">
            <h1>NUESTROS LOCALES</h1>
          </div>
          <div className="locales-pink"></div>
        </section>

        <section className="locales-page reveal is-visible">
          <div className="locales-content">
            <div className="locales-filters">
            <button className="pill active">Lima</button>
            <button className="pill">Callao</button>
            <button className="pill">Arequipa</button>
            <button className="pill">En el mundo</button>
            <div className="carousel-controls">
              <button
                className="round-arrow"
                onClick={() => handleLocaleNav(-1)}
                aria-label="Anterior local"
              >
                ‹
              </button>
              <button
                className="round-arrow"
                onClick={() => handleLocaleNav(1)}
                aria-label="Siguiente local"
              >
                ›
              </button>
            </div>
          </div>

            <div
              key={localeStart}
              className={`locales-cards ${
                localeDirection === 1 ? 'slide-next' : 'slide-prev'
              }`}
            >
            {visibleLocales.map((local) => (
              <article className="local-card" key={local.name}>
                <img src={local.img} alt={local.name} />
                <h3>{local.name}</h3>
                <p>{local.address}</p>
                <button>Ver mapa</button>
              </article>
            ))}
            </div>
          </div>
        </section>

        <footer id="contacto" className="footer locales-footer">
          <div className="locales-footer-top">
            <div className="footer-brand">SALEM</div>
            <div className="social-mini">Siguenos en: fb ig</div>
          </div>
          <div className="locales-footer-grid">
            <section>
              <h4>Suscribete para recibir novedades y promociones</h4>
              <div className="mini-form">
                <input placeholder="Nombre" />
                <input placeholder="Apellidos" />
                <input placeholder="Celular" />
                <input placeholder="Correo" />
                <button>Suscribirme</button>
              </div>
            </section>
            <section>
              <h4>Sobre Salem</h4>
              <ul>
                <li>La carta</li>
                <li>Pedir por delivery</li>
                <li>Locales</li>
                <li>Trabaja con nosotros</li>
              </ul>
            </section>
            <section>
              <h4>Ayuda y legales</h4>
              <ul>
                <li>Politica de privacidad</li>
                <li>Politica de cookies</li>
                <li>Politicas de videovigilancia</li>
                <li>Terminos y condiciones</li>
              </ul>
            </section>
          </div>
          <small>© 2026 All rights reserved SALEM</small>
        </footer>
        <section className="brands-strip">
          <span className="brands-left">acurio restaurantes</span>
          <div className="brands-right">
            <span>Barra Chalaca</span>
            <span>Mollejitas</span>
            <span>Tio Bodega</span>
            <span>La Mar</span>
            <span>Chicha</span>
            <span>Panchita</span>
            <span>Paicos</span>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand brand-text">SALEM</div>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          <a href="#carta">La Carta</a>
          <a href="#/locales">Locales</a>
          <a href="#pedido">Haz tu pedido</a>
        </nav>
        <a className="cta" href="#pedido">
          Haz tu pedido
        </a>
      </header>

      <section className="hero">
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
          />
        ))}
        <div className="overlay">
          <button
            className="arrow left"
            onClick={() =>
              setActiveSlide(
                (current) => (current - 1 + slides.length) % slides.length
              )
            }
            aria-label="Imagen anterior"
          >
            ‹
          </button>
          <button
            className="arrow right"
            onClick={() => setActiveSlide((current) => (current + 1) % slides.length)}
            aria-label="Imagen siguiente"
          >
            ›
          </button>
          <div className="dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={index === activeSlide ? 'dot active' : 'dot'}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="statement reveal">
        <p className="rainbow-text">
          El Peru es generoso. Su tierra, su gente, sus mesas, siempre listas
          para celebrar y compartir con orgullo sus sabores.
        </p>
      </section>

      <section id="historia" className="story reveal">
        <article className="tile image">
          <img
            src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1600&q=80"
            alt="Plato principal"
          />
        </article>
        <article className="tile orange">
          <h2>COCINANDO EMOCIONES HACE MAS DE 20 ANOS</h2>
          <p>
            Un camino lleno de carino y sabor, desde nuestros inicios hasta
            hoy. Nuestra casa siempre sera tu hogar.
          </p>
        </article>
        <article id="locales" className="tile pink">
          <h2>NUESTROS LOCALES</h2>
          <p>
            Muchos puntos de encuentro, la misma generosidad en todos lados.
            Encuentra tu Tanta mas cercano aqui y en el mundo.
          </p>
          <a className="outline-btn" href="#/locales">
            Conoce aqui
          </a>
        </article>
        <article className="tile image">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80"
            alt="Interior de restaurante"
          />
        </article>
      </section>

      <section id="carta" className="menu-grid section reveal">
        <article className="menu-card tall">
          <img
            src="https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=1200&q=80"
            alt="Carta"
          />
          <span>CARTA</span>
        </article>
        <article className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
            alt="Postres"
          />
          <span>POSTRES</span>
        </article>
        <article className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1200&q=80"
            alt="Desayuno"
          />
          <span>DESAYUNO</span>
        </article>
        <article className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80"
              alt="Bar"
            />
          <span>EL BAR</span>
        </article>
        <article className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80"
            alt="Para compartir llevar"
          />
          <span>PARA COMPARTIR LLEVAR</span>
        </article>
      </section>

      <footer id="contacto" className="footer reveal">
        <section id="pedido" className="reservation">
          <h2>Reserva tu mesa</h2>
          <p>Completa el formulario y te contactamos para confirmar.</p>
          <form className="reservation-form">
            <input type="text" placeholder="Nombre completo" required />
            <input type="email" placeholder="Correo" required />
            <input type="tel" placeholder="Telefono" required />
            <input type="date" required />
            <select defaultValue="2">
              <option value="1">1 persona</option>
              <option value="2">2 personas</option>
              <option value="3">3 personas</option>
              <option value="4">4 personas</option>
              <option value="5">5 o mas</option>
            </select>
            <textarea placeholder="Comentario (opcional)" rows="3"></textarea>
            <button type="submit">Solicitar reserva</button>
          </form>
        </section>
        <p>Siguenos en redes y recibe novedades y promociones.</p>
        <small>2026 Tanta React - Sitio demo en React</small>
      </footer>
      <section className="brands-strip">
        <span className="brands-left">acurio restaurantes</span>
        <div className="brands-right">
          <span>Barra Chalaca</span>
          <span>Mollejitas</span>
          <span>Tio Bodega</span>
          <span>La Mar</span>
          <span>Chicha</span>
          <span>Panchita</span>
          <span>Paicos</span>
        </div>
      </section>

      <a
        className="whatsapp-float"
        href="https://wa.me/51999999999"
        target="_blank"
        rel="noreferrer"
        aria-label="Abrir WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M19.11 17.27c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.09-.16.19-.31.21-.58.07-.28-.14-1.16-.43-2.2-1.36-.81-.73-1.36-1.64-1.52-1.92-.16-.28-.02-.43.12-.57.13-.13.28-.34.43-.51.14-.17.19-.28.28-.47.09-.19.04-.35-.02-.49-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.46h-.52c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.72 1.14 2.9c.14.19 1.96 3 4.75 4.2.66.28 1.18.45 1.59.57.67.21 1.28.18 1.76.11.54-.08 1.65-.67 1.89-1.32.24-.66.24-1.22.17-1.32-.06-.1-.24-.16-.52-.29Z" />
          <path d="M16.03 3C8.83 3 3 8.74 3 15.82c0 2.5.74 4.94 2.14 7.04L3 29l6.35-2.08c2.02 1.08 4.28 1.65 6.68 1.65 7.2 0 13.03-5.74 13.03-12.82C29.06 8.74 23.23 3 16.03 3Zm0 23.33c-2.2 0-4.35-.59-6.2-1.71l-.44-.26-3.77 1.24 1.23-3.68-.29-.46a10.48 10.48 0 0 1-1.64-5.65c0-5.84 4.86-10.59 10.84-10.59 5.98 0 10.84 4.75 10.84 10.59 0 5.84-4.86 10.52-10.57 10.52Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  )
}

export default App
