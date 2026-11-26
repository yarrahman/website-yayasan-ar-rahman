import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/#home", label: "Beranda" },
  { href: "/#about", label: "Profil" },
  { href: "/#education", label: "Pendidikan" },
  { href: "/#gallery", label: "Galeri" },
  { href: "/#registration", label: "Pendaftaran" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.nav
        className="navbar"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <a href="/#home" className="brand" onClick={() => setOpen(false)}>
          <img
            src="/images/logo.jpeg"
            alt="Logo Yayasan Ar-Rahman"
            className="brand-logo"
          />

          <div>
            <h3>YAYASAN AR-RAHMAN</h3>
          </div>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <a href="/#contact" className="nav-button">
          Hubungi Kami
        </a>

        <button
          className="hamburger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              className="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <button
                className="mobile-close"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
              >
                ✕
              </button>

              <div className="mobile-links">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}

                <a
                  href="/#contact"
                  className="mobile-cta"
                  onClick={() => setOpen(false)}
                >
                  Hubungi Kami
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
