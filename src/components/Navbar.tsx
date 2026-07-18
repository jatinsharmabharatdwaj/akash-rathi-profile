import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { siteData } from "../data/siteData";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 text-lg font-bold text-white">
            {siteData.personal.shortName}
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-900">
              {siteData.personal.name}
            </h1>

            <p className="hidden text-xs text-gray-500 sm:block">
              {siteData.personal.title}
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {siteData.navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-gray-600 transition hover:text-blue-700"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Call Button */}
        <a
          href={`tel:${siteData.contact.phoneLink}`}
          className="hidden items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 md:flex"
        >
          <Phone size={18} />
          Call Now
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {siteData.navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-medium text-gray-700 hover:text-blue-700"
              >
                {item.name}
              </a>
            ))}

            <a
              href={`tel:${siteData.contact.phoneLink}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;