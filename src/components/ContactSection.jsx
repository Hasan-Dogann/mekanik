import { Link } from "react-router-dom";
import { serviceAreas, siteSettings } from "../data/siteContent";

function ContactSection() {
  return (
    <section id="contact" className="bg-white px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
            İletişim
          </p>
          <h2 className="mb-4 text-2xl font-bold text-slate-900 md:text-4xl">
            Bizimle kolayca iletişime geçin
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Kağızman ve Kars çevresindeki doğalgaz, tesisat ve ısıtma işleri için
            telefon, WhatsApp ve konum bilgilerimiz üzerinden bize hızlıca
            ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm md:p-8">
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4">
                <p className="mb-1 text-sm text-slate-500">Yetkili kişi</p>
                <p className="text-lg font-bold text-slate-900 md:text-xl">
                  {siteSettings.contactName}
                </p>
              </div>

              <a
                href={`tel:${siteSettings.phoneHref}`}
                className="block rounded-3xl border border-slate-200 bg-white px-5 py-4 transition hover:bg-slate-100"
              >
                <p className="text-sm text-slate-500">Telefon</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {siteSettings.phone}
                </p>
              </a>

              <a
                href={`https://wa.me/${siteSettings.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="block rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-4 transition hover:bg-emerald-100"
              >
                <p className="text-sm text-emerald-700">WhatsApp</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Hızlı iletişim için yazın
                </p>
              </a>

              <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4">
                <p className="text-sm text-slate-500">Adres</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {siteSettings.address}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteSettings.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                style={{ color: "#ffffff" }}
              >
                Haritada aç
              </a>

              <Link
                to="/iletisim"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                İletişim sayfası
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 shadow-sm">
            <iframe
              src={siteSettings.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              title="Harita"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
