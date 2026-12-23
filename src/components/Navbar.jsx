import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import logo from '../assets/RHPlogo.png';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/95 text-white shadow-md backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a
          href="#home"
          onClick={closeMenu}
          className="font-brand group flex items-center gap-2.5 text-lg font-extrabold tracking-wide"
        >
          <img
            src={logo}
            alt="Royal Heritage Paints logo"
            className="h-10 w-auto rounded-md bg-white p-0.5 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span>
            Royal Heritage <span className="text-orange-500">Paints</span>
          </span>
        </a>

        <nav className="hidden gap-6 text-sm font-medium md:flex">
          <a
            href="#products"
            className="transition-colors duration-200 hover:text-orange-400"
          >
            Products
          </a>
          <a
            href="#about"
            className="transition-colors duration-200 hover:text-orange-400"
          >
            About
          </a>
          <a
            href="#contact"
            className="transition-colors duration-200 hover:text-orange-400"
          >
            Contact
          </a>
          <a
            href="#faq"
            className="transition-colors duration-200 hover:text-orange-400"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="tel:09065577458"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg"
          >
            <Phone size={16} /> Call Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 p-2.5 text-white transition hover:border-orange-400/50 hover:text-orange-400 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-slate-900 px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm font-medium">
            <a
              href="#products"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-white/10 hover:text-orange-400"
            >
              Products
            </a>
            <a
              href="#about"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-white/10 hover:text-orange-400"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-white/10 hover:text-orange-400"
            >
              Contact
            </a>
            <a
              href="#faq"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-white/10 hover:text-orange-400"
            >
              FAQ
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
