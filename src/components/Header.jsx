import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import yildizLogo from "../assets/images/yildizlogo.png";
import { siteSettings } from "../data/siteContent";

const navigationLinks = [
  { to: "/", label: "Anasayfa" },
  { to: "/hakkimizda", label: "Hakkımızda" },
  { to: "/hizmetler", label: "Hizmetler" },
  { to: "/iletisim", label: "İletişim" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const companyWords = siteSettings.companyName.split(" ");
  const firstWord = companyWords[0] || "Yıldız";
  const restWords = companyWords.slice(1).join(" ") || "Mekanik";

  const isActivePath = (path) =>
    path === "/"
      ? location.pathname === path
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex min-w-0 items-center gap-3"
        >
          <img
            src={yildizLogo}
            alt="Yıldız Mekanik Logo"
            className="h-10 w-10 rounded-full bg-white/5 object-contain p-1 sm:h-11 sm:w-11"
          />

          <div className="min-w-0">
            <p className="truncate text-base font-bold sm:text-lg">
              {firstWord} <span className="text-orange-400">{restWords}</span>
            </p>
            <p className="max-w-[11rem] truncate text-[11px] uppercase tracking-[0.2em] text-slate-400 sm:max-w-none sm:text-xs sm:tracking-[0.24em]">
              {siteSettings.serviceArea}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActivePath(link.to)
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={`tel:${siteSettings.phoneHref}`}
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <Phone size={16} />
            {siteSettings.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white/10 md:hidden"
          aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActivePath(link.to)
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <a
              href={`tel:${siteSettings.phoneHref}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Phone size={16} />
              {siteSettings.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
