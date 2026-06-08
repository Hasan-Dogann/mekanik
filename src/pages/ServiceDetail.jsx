import { Link, useParams } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { getServiceById, siteSettings } from "../data/siteContent";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
} from "../utils/structuredData";

function ServiceDetail() {
  const { id } = useParams();
  const service = getServiceById(id);

  if (!service) {
    return (
      <section className="min-h-screen bg-slate-100 px-4 py-16 md:px-6">
        <SeoHead
          title={`Hizmet Bulunamadı | ${siteSettings.companyName}`}
          description="Aradığınız hizmet detayına şu anda ulaşılamıyor."
          structuredData={[
            buildLocalBusinessSchema(),
            buildBreadcrumbSchema([
              { name: "Anasayfa", path: "/" },
              { name: "Hizmetler", path: "/hizmetler" },
            ]),
          ]}
        />
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="mb-3 text-2xl font-bold text-slate-900 md:text-3xl">
            Hizmet bulunamadı
          </h1>
          <p className="mb-6 text-slate-600">
            İstediğiniz hizmet detayına şu anda ulaşılamıyor.
          </p>
          <Link
            to="/hizmetler"
            className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Hizmetlere dön
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-8 md:px-6 md:py-12">
      <SeoHead
        title={`${service.seoTitle} | ${siteSettings.companyName}`}
        description={service.seoDescription}
        keywords={[...service.seoKeywords, ...service.relatedQueries]}
        structuredData={[
          buildLocalBusinessSchema(),
          buildServiceSchema(service),
          buildBreadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Hizmetler", path: "/hizmetler" },
            { name: service.searchTitle, path: `/hizmetler/${service.id}` },
          ]),
        ]}
      />

      <div className="mx-auto max-w-7xl">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="transition hover:text-orange-500">
            Anasayfa
          </Link>
          <span>/</span>
          <Link to="/hizmetler" className="transition hover:text-orange-500">
            Hizmetler
          </Link>
          <span>/</span>
          <span className="text-slate-700">{service.searchTitle}</span>
        </nav>

        <div className="mb-6">
          <Link
            to="/hizmetler"
            className="inline-flex items-center font-medium text-slate-600 transition hover:text-orange-500"
          >
            ← Hizmetlere dön
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <img
              src={service.mediaUrl}
              alt={`${service.searchTitle} görseli`}
              className="h-[260px] w-full object-cover sm:h-[320px] md:h-[520px]"
            />
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-orange-500">
              {service.searchTitle}
            </p>

            <h1 className="mb-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              {service.title}
            </h1>

            <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              {service.shortDescription}
            </p>

            <p className="mt-6 text-base leading-8 text-slate-700 md:text-lg">
              {service.fullDescription}
            </p>

            <div className="mt-8 rounded-3xl bg-slate-50 p-5">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Bu hizmet kapsamında
              </h2>
              <ul className="space-y-3">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="text-sm leading-7 text-slate-600">
                    • {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Bu hizmet için sık aranan ifadeler
              </h2>
              <div className="flex flex-wrap gap-3">
                {service.relatedQueries.map((query) => (
                  <span
                    key={query}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {query}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${siteSettings.phoneHref}`}
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                {siteSettings.phone}
              </a>
              <a
                href={`https://wa.me/${siteSettings.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                WhatsApp ile yazın
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Süreç
            </p>
            <h2 className="mb-2 text-xl font-semibold text-slate-900">
              Önce ihtiyacı netleştiriyoruz
            </h2>
            <p className="text-sm leading-7 text-slate-600">
              Uygulamaya başlamadan önce mevcut durumu değerlendirip en doğru
              çözümü birlikte belirliyoruz.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              İşçilik
            </p>
            <h2 className="mb-2 text-xl font-semibold text-slate-900">
              Düzenli ve kontrollü uygulama
            </h2>
            <p className="text-sm leading-7 text-slate-600">
              Sahada gereksiz karmaşa oluşturmadan, temiz ve planlı bir çalışma
              akışıyla ilerliyoruz.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Destek
            </p>
            <h2 className="mb-2 text-xl font-semibold text-slate-900">
              Hızlı iletişim ve teslim
            </h2>
            <p className="text-sm leading-7 text-slate-600">
              Sorularınız için doğrudan bize ulaşabilir, iş sonrası gerekli
              bilgilendirmeyi net şekilde alabilirsiniz.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetail;
