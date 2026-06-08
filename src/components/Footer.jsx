import { Link } from "react-router-dom";
import { serviceCategories, siteSettings } from "../data/siteContent";

const navigationLinks = [
  { to: "/", label: "Anasayfa" },
  { to: "/hakkimizda", label: "Hakkımızda" },
  { to: "/hizmetler", label: "Hizmetler" },
  { to: "/iletisim", label: "İletişim" },
];

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1.35fr_0.8fr_1fr] md:px-6">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">
            {siteSettings.companyName}
          </p>
          <h2 className="mb-4 text-2xl font-bold text-slate-900">
            Kağızman ve Kars çevresinde doğalgaz, su tesisatı ve ısıtma çözümleri
          </h2>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Yerinde keşif, temiz işçilik ve düzenli uygulama anlayışıyla
            doğalgaz tesisatı, su tesisatı, sıhhi tesisat, petek döşeme, kombi,
            klima, kazan sistemleri ve yerden ısıtma hizmetleri sunuyoruz.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {serviceCategories.slice(0, 4).map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Menü
          </p>
          <div className="flex flex-col gap-3">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-slate-600 transition hover:text-orange-500"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            İletişim
          </p>
          <div className="space-y-3 text-sm text-slate-600">
            <p>{siteSettings.contactName}</p>
            <a
              href={`tel:${siteSettings.phoneHref}`}
              className="block transition hover:text-orange-500"
            >
              {siteSettings.phone}
            </a>
            <p>{siteSettings.address}</p>
            <a
              href={`https://wa.me/${siteSettings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
            >
              WhatsApp ile ulaş
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-500 md:px-6">
        {siteSettings.footerText}
      </div>
    </footer>
  );
}

export default Footer;
