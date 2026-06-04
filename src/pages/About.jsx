import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import {
  aboutContent,
  serviceAreas,
  serviceCategories,
  siteSettings,
} from "../data/siteContent";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "../utils/structuredData";

function About() {
  return (
    <section className="min-h-screen bg-slate-100 px-4 py-14 md:px-6 md:py-16">
      <SeoHead
        title={`Kağızman Kars Hakkımızda | ${siteSettings.companyName}`}
        description="Yıldız Mekanik hakkında bilgi alın. Kağızman ve Kars çevresinde doğalgaz, sıhhi tesisat, kombi, klima, kazan sistemleri ve yerden ısıtma alanlarında hizmet veriyoruz."
        keywords={[
          "Kağızman mekanik firması",
          "Kars tesisat firması",
          "Kağızman doğalgaz ustası",
          "Kars kombi ve tesisat hizmeti",
        ]}
        structuredData={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Hakkımızda", path: "/hakkimizda" },
          ]),
        ]}
      />

      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] bg-white p-8 shadow-sm md:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            {aboutContent.title}
          </p>

          <h1 className="max-w-4xl text-2xl font-bold text-slate-900 md:text-4xl">
            Kağızman ve Kars çevresinde güven veren doğalgaz ve tesisat uygulamaları
          </h1>

          <p className="mt-6 max-w-4xl text-base leading-8 text-slate-600 md:text-lg">
            {aboutContent.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {serviceCategories.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-8">
              <h2 className="mb-4 text-2xl font-semibold text-slate-900">
                Misyonumuz
              </h2>
              <p className="text-sm leading-7 text-slate-600 md:text-base">
                {aboutContent.mission}
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-8">
              <h2 className="mb-4 text-2xl font-semibold text-slate-900">
                Vizyonumuz
              </h2>
              <p className="text-sm leading-7 text-slate-600 md:text-base">
                {aboutContent.vision}
              </p>
            </article>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {aboutContent.values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  Değerlerimiz
                </p>
                <h3 className="mb-3 text-xl font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600 md:text-base">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-700"
              >
                {area}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-slate-950 px-6 py-8 text-white md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-orange-300">
                İletişim
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                İhtiyacınızı birlikte değerlendirelim
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-300 md:text-base">
                Doğrudan {siteSettings.contactName} ile görüşebilir, keşif ve
                uygulama süreci için hızlıca bilgi alabilirsiniz.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${siteSettings.phoneHref}`}
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                {siteSettings.phone}
              </a>
              <Link
                to="/iletisim"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                İletişim sayfasına git
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
