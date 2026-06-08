import SeoHead from "../components/SeoHead";
import {
  serviceAreas,
  serviceCategories,
  siteSettings,
} from "../data/siteContent";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "../utils/structuredData";

function Contact() {
  return (
    <section className="min-h-screen bg-slate-100 px-4 py-14 md:px-6">
      <SeoHead
        title={`Kağızman Tesisat İletişim | ${siteSettings.companyName}`}
        description="Kağızman'daki doğalgaz tesisatı, su tesisatı, sıhhi tesisat ve petek döşeme işleriniz için Yıldız Mekanik ile iletişime geçin."
        keywords={[
          "Kağızman tesisat iletişim",
          "Kağızman doğalgaz ustası telefon",
          "Kağızman su tesisatçısı numarası",
        ]}
        structuredData={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "İletişim", path: "/iletisim" },
          ]),
        ]}
      />

      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
            İletişim
          </p>

          <h1 className="mb-4 text-2xl font-bold text-slate-900 md:text-4xl">
            Kağızman ve Kars çevresindeki işleriniz için bize doğrudan ulaşın
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Doğalgaz tesisatı, su tesisatı, kombi, klima, kazan sistemleri ve
            yerden ısıtma ihtiyaçlarınız için telefon ve WhatsApp üzerinden
            hızlıca bilgi alabilirsiniz.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-5">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Yetkili kişi</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {siteSettings.contactName}
              </p>
            </div>

            <a
              href={`tel:${siteSettings.phoneHref}`}
              className="block rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:border-orange-300"
            >
              <p className="text-sm text-slate-500">Telefon</p>
              <p className="mt-2 text-2xl font-bold text-orange-500">
                {siteSettings.phone}
              </p>
            </a>

            <a
              href={`https://wa.me/${siteSettings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="block rounded-[2rem] border border-emerald-200 bg-emerald-50 p-6 shadow-sm transition hover:bg-emerald-100"
            >
              <p className="text-sm text-emerald-700">WhatsApp</p>
              <p className="mt-2 text-xl font-bold text-slate-900">
                Hızlı cevap için yazın
              </p>
            </a>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Adres</p>
              <p className="mt-2 text-xl font-bold text-slate-900">
                {siteSettings.address}
              </p>
              <a
                href={siteSettings.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                style={{ color: "#ffffff" }}
              >
                Haritada aç
              </a>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                Hizmet Alanları
              </p>
              <div className="flex flex-wrap gap-3">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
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

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                Çalıştığımız Hizmetler
              </p>
              <div className="flex flex-wrap gap-3">
                {serviceCategories.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  1
                </p>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                  İhtiyacınızı anlatın
                </h2>
                <p className="text-sm leading-7 text-slate-600">
                  Sorununuzu veya yapmak istediğiniz işi kısa şekilde paylaşın.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  2
                </p>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                  Uygun çözümü netleştirelim
                </h2>
                <p className="text-sm leading-7 text-slate-600">
                  İşin kapsamını, uygun zamanı ve gerekli uygulamayı birlikte
                  belirleyelim.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  3
                </p>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                  Sahaya geçelim
                </h2>
                <p className="text-sm leading-7 text-slate-600">
                  Planlanan uygulamayı düzenli, temiz ve kontrollü şekilde
                  tamamlayalım.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
