import {
  localHighlights,
  serviceAreas,
  serviceCategories,
  siteSettings,
} from "../data/siteContent";

function LocalCoverageSection() {
  return (
    <section className="bg-slate-100 px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">
              Kağızman / Kars Hizmet Alanı
            </p>
            <h2 className="max-w-3xl text-2xl font-bold text-slate-900 md:text-4xl">
              Bölgede aranan temel tesisat ve mekanik işler için tek noktadan çözüm
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
              {siteSettings.companyName}; Kağızman, Kars ve yakın çevrede
              doğalgaz tesisatı, su tesisatı, sıhhi tesisat, kombi, klima, kazan
              ve yerden ısıtma gibi birbiriyle ilişkili sistemleri birlikte ele
              alır. Bu sayede uygulama süreci daha planlı ilerler, farklı işler
              arasında kopukluk oluşmaz.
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
          </div>

          <div className="grid gap-4">
            {localHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600 md:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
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
      </div>
    </section>
  );
}

export default LocalCoverageSection;
