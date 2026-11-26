// src/components/layout/Footer.jsx
import { contact } from "../../data/contact";

const icon = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function Footer() {
  const whatsapp =
    "https://wa.me/" +
    String(contact.phone).replace(/\D/g, "").replace(/^0/, "62");
  const maps =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(contact.address);

  return (
    <footer className="footer" id="footer">
      <div className="footer-bar">
        <div className="footer-brand">
          <strong>Yayasan Ar-Rahman</strong>
          <small>© 2026 Yayasan Ar-Rahman</small>
        </div>

        <div className="footer-icons">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <svg {...icon}>
              <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
              <path
                transform="translate(7.2 7.2) scale(0.4)"
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              />
            </svg>
          </a>
          <a href={`mailto:${contact.email}`} aria-label="Email" title="Email">
            <svg {...icon}>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </a>
          <a
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lokasi di Google Maps"
            title="Google Maps"
          >
            <svg {...icon}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
