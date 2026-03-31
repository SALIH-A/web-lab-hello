import { useState } from "react";

const navLinks = [
  { href: "#hero", label: "Ana Sayfa" },
  { href: "#about", label: "Hakkımda" },
  { href: "#projects", label: "Projeler" },
  { href: "#contact", label: "İletişim" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="text-xl font-bold text-blue-600 dark:text-blue-400">
          Portfolyo
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Dark mode toggle */}
        <button
          onClick={() => document.documentElement.classList.toggle("dark")}
          className="hidden md:flex bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 w-9 h-9 items-center justify-center rounded-full hover:scale-110 transition-transform"
          aria-label="Tema değiştir"
        >
          <span className="dark:hidden" aria-hidden="true">&#9790;</span>
          <span className="hidden dark:inline" aria-hidden="true">&#9728;</span>
        </button>

        {/* Mobil menu butonu */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => document.documentElement.classList.toggle("dark")}
            className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 w-9 h-9 flex items-center justify-center rounded-full"
            aria-label="Tema değiştir"
          >
            <span className="dark:hidden" aria-hidden="true">&#9790;</span>
            <span className="hidden dark:inline" aria-hidden="true">&#9728;</span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2"
            aria-label="Menü"
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-0.5 bg-gray-600 dark:bg-gray-300 mb-1.5 transition-transform" />
            <span className="block w-6 h-0.5 bg-gray-600 dark:bg-gray-300 mb-1.5 transition-opacity" />
            <span className="block w-6 h-0.5 bg-gray-600 dark:bg-gray-300 transition-transform" />
          </button>
        </div>
      </nav>

      {/* Mobil menu */}
      {menuOpen && (
        <ul className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 pb-4 shadow-lg">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
