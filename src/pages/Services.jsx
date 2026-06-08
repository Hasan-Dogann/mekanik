import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import {
  seoDefaults,
  serviceCategories,
  services,
  siteSettings,
} from "../data/siteContent";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildServicesItemListSchema,
} from "../utils/structuredData";

function Services({ isHomepage = false }) {
  const visibleServices = services;

  const sectionIntro = isHomepage
    ? "Kağızman ve Kars çevresinde sunduğumuz doğalgaz tesisatı, su tesisatı, sıhhi tesisat, petek döşeme, kombi alt yapısı, klima, kazan ve yerden ısıtma hizmetlerini aşağıda inceleyebilirsiniz."
    : "Kağızman'da en sık aranan tesisat ve mekanik hizmet başlıklarını açık şekilde listeliyoruz. İhtiyacınıza uygun sayfaya geçerek ilgili hizmet detaylarını ve uygulama kapsamını doğrudan inceleyebilirsiniz.";

  return (
    <section
      id="services"
      className={`px-4 md:px-6 ${
        isHomepage ? "bg-slate-100 py-16" : "min-h-screen bg-slate-100 py-14"
      }`}
    >
      {!isHomepage && (
        <SeoHead
          title={`Kağızman Tesisat Hizmetleri | ${siteSettings.companyName}`}
          description="Kağızman doğalgaz tesisatı, su tesisatı, sıhhi tesisat, petek döşeme, kombi alt yapısı ve yerden ısıtma hizmetlerimizi inceleyin."
          keywords={[...seoDefaults.keywords, ...serviceCategories]}
          structuredData={[
            buildLocalBusinessSchema(),
            buildServicesItemListSchema(),
            buildBreadcrumbSchema([
              { name: "Anasayfa", path: "/" },
              { name: "Hizmetler", path: "/hizmetler" },
            ]),
          ]}
        />
      )}

      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-orange-500">
            Hizmetlerimiz
          </p>

          <h1 className="mb-4 text-2xl font-bold text-slate-900 md:text-4xl">
            {isHomepage
              ? "Kağızman için sunduğumuz tesisat ve mekanik hizmetler"
              : "Kağızman'da aranan tesisat hizmetleri"}
          </h1>

          <p className="mx-auto max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
            {sectionIntro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {serviceCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {visibleServices.map((item) => (
            <Link key={item.id} to={`/hizmetler/${item.id}`} className="group block">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
                <div className="relative h-[220px] overflow-hidden bg-slate-950">
                  <img
                    src={item.mediaUrl}
                    alt={`${item.searchTitle} hizmet görseli`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-transparent" />
                  <p className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
                    {item.label}
                  </p>
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
                    {item.tagline}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                    {item.searchTitle}
                  </p>

                  <h2 className="mb-3 text-lg font-semibold leading-snug text-slate-900">
                    {item.title}
                  </h2>

                  <p className="mb-4 text-sm leading-7 text-slate-600">
                    {item.shortDescription}
                  </p>

                  <ul className="mb-6 space-y-2 text-sm leading-6 text-slate-500">
                    {item.highlights.slice(0, 2).map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-sm font-semibold text-orange-500 group-hover:underline">
                      Detayları Gör
                    </span>
                    <span className="text-slate-400 transition group-hover:text-orange-500">
                      →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {isHomepage && (
          <div className="mt-8 text-center">
            <Link
              to="/hizmetler"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              style={{ color: "#ffffff" }}
            >
              Tüm Hizmetleri Gör
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default Services;
