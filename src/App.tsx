import { useState } from 'react'
import './App.css'

const navItems = [
  { label: 'Palvelut', href: '#palvelut' },
  { label: 'Hinnoittelu', href: '#hinnoittelu' },
  { label: 'Esimerkit', href: '/esimerkit' },
  { label: 'Meistä', href: '#meista' },
  { label: 'Ota yhteyttä', href: '#yhteys' },
]

const heroBenefits = [
  { label: 'Toimii mobiilissa', icon: 'phone' },
  { label: 'Nopea toimitus', icon: 'bolt' },
  { label: 'Me hoidamme kaiken', icon: 'check' },
] as const

const benefits = [
  {
    title: 'Nopea toimitus',
    text: 'Toimitamme valmiit sivut sovitussa aikataulussa – ilman turhaa odottelua.',
    icon: 'rocket',
  },
  {
    title: 'Moderni & responsiivinen',
    text: 'Tyylikäs design, joka toimii moitteettomasti kaikilla laitteilla.',
    icon: 'monitor',
  },
  {
    title: 'SEO-ystävällinen',
    text: 'Sivut rakennetaan hakukoneille optimoidusti, jotta asiakkaat löytävät sinut helpommin.',
    icon: 'search',
  },
  {
    title: 'Helppo ylläpitää',
    text: 'Päivität tekstiä ja kuvat itse helposti – me opastamme sinut alkuun.',
    icon: 'settings',
  },
] as const

const pricingPlans = [
  {
    name: 'Perus',
    price: '990 €',
    suffix: '',
    text: 'Yksinkertainen ja tehokas sivusto yrityksesi perustarpeisiin.',
    features: [
      '1–5 sivua',
      'Responsiivinen design',
      'Perus-SEO',
      'Yhteydenottolomake',
      'Toimitusaika n. 2–3 viikkoa',
    ],
  },
  {
    name: 'Laajennettu',
    price: '1 890 €',
    suffix: '',
    text: 'Kattava ratkaisu kasvavalle yritykselle, joka haluaa enemmän.',
    popular: true,
    features: [
      '5–10 sivua',
      'Responsiivinen design',
      'Perus-SEO',
      'Yhteydenottolomake',
      'Kuvapankin kuvat',
      'Toimitusaika n. 3–4 viikkoa',
    ],
  },
  {
    name: 'Premium',
    price: '2 990 €',
    suffix: 'alkaen',
    text: 'Räätälöity ja laaja kokonaisuus yritykselle, joka haluaa erottua.',
    features: [
      'Räätälöity sivurakenne',
      'Responsiivinen design',
      'Laaja SEO-perustus',
      'Yhteydenottolomake',
      'Kuvapankin kuvat',
      'Toimitusaika sopimuksen mukaan',
    ],
  },
]

const processSteps = [
  {
    title: 'Keskustelu',
    text: 'Käymme läpi tarpeesi ja tavoitteesi. Saat selkeän suunnitelman ja tarjouksen.',
    icon: 'chat',
  },
  {
    title: 'Suunnittelu',
    text: 'Suunnittelemme sivut toiveidesi mukaan ja pidämme sinut mukana.',
    icon: 'edit',
  },
  {
    title: 'Toteutus',
    text: 'Rakennamme sivut huolellisesti, nopeasti ja laadukkaasti.',
    icon: 'monitor',
  },
  {
    title: 'Julkaisu',
    text: 'Julkaisemme sivut, koulutamme ja olemme tukenasi jatkossakin.',
    icon: 'rocket',
  },
] as const

type IconName =
  | 'arrow'
  | 'bolt'
  | 'chat'
  | 'check'
  | 'edit'
  | 'mail'
  | 'menu'
  | 'monitor'
  | 'phone'
  | 'rocket'
  | 'search'
  | 'settings'
  | 'shield'
  | 'tree'

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 2,
  }

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {name === 'arrow' && (
        <>
          <path {...common} d="M5 12h14" />
          <path {...common} d="m13 6 6 6-6 6" />
        </>
      )}
      {name === 'bolt' && <path {...common} d="m13 2-8 12h7l-1 8 8-12h-7z" />}
      {name === 'chat' && (
        <>
          <path {...common} d="M21 12a8 8 0 0 1-8 8H7l-4 3v-7a8 8 0 1 1 18-4Z" />
          <path {...common} d="M8 11h8" />
          <path {...common} d="M8 15h5" />
        </>
      )}
      {name === 'check' && <path {...common} d="m5 12 4 4L19 6" />}
      {name === 'edit' && (
        <>
          <path {...common} d="M12 20h9" />
          <path {...common} d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </>
      )}
      {name === 'mail' && (
        <>
          <rect {...common} x="3" y="5" width="18" height="14" rx="2" />
          <path {...common} d="m3 7 9 6 9-6" />
        </>
      )}
      {name === 'menu' && (
        <>
          <path {...common} d="M4 7h16" />
          <path {...common} d="M4 12h16" />
          <path {...common} d="M4 17h16" />
        </>
      )}
      {name === 'monitor' && (
        <>
          <rect {...common} x="3" y="4" width="18" height="13" rx="2" />
          <path {...common} d="M8 21h8" />
          <path {...common} d="M12 17v4" />
          <path {...common} d="m8 11 2 2 5-5" />
        </>
      )}
      {name === 'phone' && (
        <>
          <rect {...common} x="7" y="2" width="10" height="20" rx="2" />
          <path {...common} d="M11 18h2" />
        </>
      )}
      {name === 'rocket' && (
        <>
          <path {...common} d="M14 4c3 1 5 3 6 6l-6 6-5-5Z" />
          <path {...common} d="M9 11 5 12l-2 4 4-2" />
          <path {...common} d="m13 15-1 4-4 2 2-4" />
          <path {...common} d="M15 9h.01" />
        </>
      )}
      {name === 'search' && (
        <>
          <circle {...common} cx="11" cy="11" r="7" />
          <path {...common} d="m16 16 5 5" />
        </>
      )}
      {name === 'settings' && (
        <>
          <circle {...common} cx="12" cy="12" r="3" />
          <path {...common} d="M12 2v3" />
          <path {...common} d="M12 19v3" />
          <path {...common} d="M4.9 4.9 7 7" />
          <path {...common} d="m17 17 2.1 2.1" />
          <path {...common} d="M2 12h3" />
          <path {...common} d="M19 12h3" />
          <path {...common} d="M4.9 19.1 7 17" />
          <path {...common} d="m17 7 2.1-2.1" />
        </>
      )}
      {name === 'shield' && (
        <>
          <path {...common} d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z" />
          <path {...common} d="m9 12 2 2 4-5" />
        </>
      )}
      {name === 'tree' && (
        <>
          <path {...common} d="M12 3 6 11h4l-5 7h14l-5-7h4z" />
          <path {...common} d="M12 18v4" />
        </>
      )}
    </svg>
  )
}

function Brand() {
  return (
    <a className="brand" href="#etusivu" aria-label="Haantion Verkkopalvelut etusivulle">
      <span className="brand-mark">
        <Icon name="tree" />
      </span>
      <span>
        <strong>Haantion</strong>
        <small>Verkkopalvelut</small>
      </span>
    </a>
  )
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <Brand />

      <button
        className="menu-button"
        type="button"
        aria-expanded={isOpen}
        aria-controls="main-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="sr-only">Avaa valikko</span>
        <Icon name="menu" />
      </button>

      <nav id="main-navigation" className={isOpen ? 'nav nav-open' : 'nav'}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="button button-primary header-cta" href="#yhteys">
        Pyydä ilmainen arvio
        <Icon name="arrow" />
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="etusivu">
      <div className="hero-content">
        <p className="eyebrow">PAIKALLINEN VERKKOPALVELU PIENYRITYKSILLE</p>
        <h1>Ammattimaiset verkkosivut pienyrityksille.</h1>
        <h2>Helposti. Ilman IT-säätöä.</h2>
        <p className="lead">
          Suunnittelemme ja toteutamme modernit, nopeat ja hakukoneystävälliset verkkosivut,
          jotka tuovat sinulle asiakkaita – ei päänvaivaa.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#yhteys">
            Pyydä ilmainen arvio
            <Icon name="arrow" />
          </a>
          <a className="button button-secondary" href="/esimerkit">
            Katso esimerkkejä
          </a>
        </div>
        <div className="hero-benefits" aria-label="Tärkeimmät hyödyt">
          {heroBenefits.map((benefit) => (
            <span key={benefit.label}>
              <Icon name={benefit.icon} />
              {benefit.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="benefits section" id="palvelut">
      <div className="section-heading">
        <span>Miksi Haantion Verkkopalvelut?</span>
        <h2>Verkkosivut, jotka tuovat tulosta.</h2>
      </div>
      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.title}>
            <Icon name={benefit.icon} />
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section className="pricing section" id="hinnoittelu">
      <div className="section-heading">
        <span>Selkeät hinnat. Ei piilokuluja.</span>
        <h2>Valitse sopiva kokonaisuus.</h2>
        <p>Kaikki paketit sisältävät suunnittelun, toteutuksen, responsiivisen designin ja perus-SEO:n.</p>
      </div>
      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article className={plan.popular ? 'price-card featured' : 'price-card'} key={plan.name}>
            {plan.popular && <div className="popular-label">Suosituin</div>}
            <h3>{plan.name}</h3>
            <p>{plan.text}</p>
            <div className="price">
              <strong>{plan.price}</strong>
              {plan.suffix && <span>{plan.suffix}</span>}
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" />
                  {feature}
                </li>
              ))}
            </ul>
            <a className={plan.popular ? 'button button-primary' : 'button button-secondary'} href="#yhteys">
              Pyydä ilmainen arvio
              <Icon name="arrow" />
            </a>
          </article>
        ))}
      </div>
      <p className="pricing-note">
        <Icon name="shield" />
        Tyytyväisyystakuu – teemme sivuista juuri sellaiset kuin tarvitset.
      </p>
    </section>
  )
}

function Process() {
  return (
    <section className="process section">
      <div className="section-heading">
        <span>Näin prosessi etenee</span>
        <h2>Yksinkertainen prosessi.</h2>
      </div>
      <div className="process-row">
        {processSteps.map((step, index) => (
          <article className="process-step" key={step.title}>
            <div className="step-number">{index + 1}</div>
            <div className="step-icon">
              <Icon name={step.icon} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta-section section" id="yhteys">
      <div>
        <h2>Valmis ottamaan seuraavan askeleen?</h2>
        <p>Pyydä ilmainen arvio ja saat ehdotuksen juuri sinun yrityksellesi.</p>
      </div>
      <a className="button button-light" href="mailto:info@haantionverkkopalvelut.fi">
        Pyydä ilmainen arvio
        <Icon name="arrow" />
      </a>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="meista">
      <div className="footer-brand">
        <Brand />
        <p>Modernit ja tehokkaat verkkosivut pienyrityksille, jotka haluavat kasvaa.</p>
      </div>
      <div className="footer-column">
        <h3>Palvelut</h3>
        <a href="#palvelut">Verkkosivut</a>
        <a href="#palvelut">Ylläpito</a>
        <a href="#palvelut">Hakukoneoptimointi</a>
        <a href="#palvelut">Verkkokaupat</a>
      </div>
      <div className="footer-column">
        <h3>Tietoa</h3>
        <a href="#meista">Meistä</a>
        <a href="#palvelut">Usein kysytyt</a>
        <a href="/esimerkit">Referenssit</a>
        <a href="#yhteys">Ota yhteyttä</a>
      </div>
      <div className="footer-column">
        <h3>Yhteystiedot</h3>
        <a href="mailto:info@haantionverkkopalvelut.fi">info@haantionverkkopalvelut.fi</a>
        <a href="tel:+358401234567">040 123 4567</a>
        <span>Toimimme koko Suomessa</span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Pricing />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
