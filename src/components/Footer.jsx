function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <section className="footer-brand" aria-label="Despre Gusto">
            <a
              className="footer-logo"
              href="/"
              aria-label="Gusto - pagina principală"
            >
              <span className="footer-logo-mark" aria-hidden="true">
                G
              </span>
              <span>GUSTO</span>
            </a>
            <p>
              Mâncare bună, ingrediente proaspete și livrare rapidă, direct la
              tine acasă.
            </p>
            <span className="footer-tagline">Gust bun. Zi de zi.</span>
          </section>

          <nav className="footer-column" aria-label="Linkuri rapide">
            <h2>Linkuri rapide</h2>
            <a href="/">Acasă</a>
            <a href="#meniu">Meniu</a>
            <a href="#comanda">Comandă</a>
            <a href="#despre-noi">Despre noi</a>
          </nav>

          <section className="footer-column footer-contact">
            <h2>Hai să vorbim</h2>
            <div className="footer-contact-item">
              <LocationIcon />
              <span>Str. Principală nr. 123, Brașov, România</span>
            </div>
            <a className="footer-contact-item" href="tel:+40721123456">
              <PhoneIcon />
              <span>+40 721 123 456</span>
            </a>
            <a
              className="footer-contact-item"
              href="mailto:mazzcomputers@gmail.com"
            >
              <MailIcon />
              <span>mazzcomputers@gmail.com</span>
            </a>
          </section>

          <section className="footer-column footer-follow">
            <h2>Ne găsești și aici</h2>
            <div className="footer-socials" aria-label="Rețele sociale">
              <a href="#" aria-label="Facebook">
                f
              </a>
              <a href="#" aria-label="Instagram">
                ig
              </a>
              <a href="#" aria-label="TikTok">
                ♪
              </a>
            </div>
            <p className="footer-green-note">
              <span aria-hidden="true">✦</span>
              Împreună pentru un Brașov mai verde!
            </p>
          </section>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Gusto. Toate drepturile rezervate.</p>
          <nav className="footer-legal" aria-label="Informații legale">
            <a href="#termeni">Termeni și condiții</a>
            <a href="#confidentialitate">Confidențialitate</a>
            <a href="#cookies">Cookie-uri</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
