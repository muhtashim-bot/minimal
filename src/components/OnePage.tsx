import {
  CONTACT_EMAIL,
  FOLON_APP,
  HOTLINE,
  ai,
  backers,
  contact,
  nav,
  opening,
  services,
  statusLabel,
  team,
} from '@/content/site';

type Theme = 'light' | 'dark';

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Investing or lending')}`;

function Logo() {
  return (
    <svg viewBox="0 0 150 44" width="118" height="35" role="img" aria-label="iFarmer" className="logo">
      <path d="M9.5 13.5c-1.2-5.6 2.4-10.4 9.8-11.6-0.4 6.8-4.2 10.9-9.8 11.6z" style={{ fill: 'var(--logo-leaf)' }} />
      <path
        d="M9.6 13.2c2.2-3.2 4.6-5.6 7.6-7.6"
        style={{ stroke: 'var(--logo-vein)' }}
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="6.6" y="17" width="5.6" height="20" rx="2.8" style={{ fill: 'var(--logo-ink)' }} />
      <text
        x="16"
        y="37"
        fontFamily="Quicksand, ui-rounded, sans-serif"
        fontWeight="700"
        fontSize="31"
        letterSpacing="-0.5"
        style={{ fill: 'var(--logo-ink)' }}
      >
        farmer
      </text>
    </svg>
  );
}

export default function OnePage({ theme }: { theme: Theme }) {
  return (
    <div className="site" data-theme={theme} id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="wrap header">
        <a href="#top" className="logo-link">
          <Logo />
        </a>
        <nav aria-label="Sections">
          <ul className="nav">
            {nav.map((n) => (
              <li key={n.href} className={n.href === '#contact' ? 'nav-keep' : undefined}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section className="wrap opening" aria-labelledby="opening-title">
          <div>
            <h1 id="opening-title">{opening.title}</h1>
            <p className="reach">{opening.reach}</p>
            <a className="btn" href="#contact">
              Contact us
            </a>
          </div>
          <div className="photo">
            <img
              src={`/photos/${opening.photo.name}-1080.jpg`}
              srcSet={`/photos/${opening.photo.name}-1080.jpg 1080w, /photos/${opening.photo.name}-1920.jpg 1920w`}
              sizes="(min-width: 1000px) 440px, 100vw"
              width={1080}
              height={720}
              alt={opening.photo.alt}
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="section" id="what-we-do" aria-labelledby="what-title">
          <div className="wrap">
            <h2 id="what-title">What we do</h2>
            <ul className="services">
              {services.map((s) => (
                <li key={s.name} className="service">
                  <p className="figure">
                    {s.figure}
                    <span className="unit">{s.unit}</span>
                  </p>
                  <h3>{s.name}</h3>
                  <p className="body">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section band" id="ai-and-data" aria-labelledby="ai-title">
          <div className="wrap">
            <h2 id="ai-title">AI and data at play</h2>
            <p className="lead">{ai.intro}</p>

            <ol className="stages" aria-label="How data turns into action">
              {ai.stages.map((s) => (
                <li key={s.name} className="stage">
                  <h3>{s.name}</h3>
                  <p className="body">{s.body}</p>
                </li>
              ))}
            </ol>

            <ul className="caps" aria-label="What runs today">
              {ai.capabilities.map((c) => (
                <li key={c.name} className="cap">
                  <h3>{c.name}</h3>
                  <span className={`status status-${c.status}`}>
                    <span className="dot" aria-hidden="true" />
                    {statusLabel[c.status]}
                  </span>
                  <p className="body">{c.body}</p>
                </li>
              ))}
            </ul>

            <p className="note">{ai.responsible}</p>
          </div>
        </section>

        <section className="section" id="team" aria-labelledby="team-title">
          <div className="wrap">
            <h2 id="team-title" className="h2-small">
              Team and backers
            </h2>
            <ul className="team">
              {team.map((t) => (
                <li key={t.name}>
                  <p className="person">{t.name}</p>
                  <p className="role">{t.role}</p>
                </li>
              ))}
            </ul>
            <p className="note backers">{backers}</p>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">{contact.title}</h2>
            <div className="contact-row">
              <a className="btn" href={mailto}>
                {contact.button}
              </a>
              <a className="email" href={mailto}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <p className="footer-left">
            <span>© {new Date().getFullYear()} iFarmer</span>
            <a href="https://www.ifarmer.asia/privacy">Privacy</a>
          </p>
          <p>
            Farmers: <a href={FOLON_APP}>Folon app</a>, hotline <a href={`tel:+88${HOTLINE}`}>{HOTLINE}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
