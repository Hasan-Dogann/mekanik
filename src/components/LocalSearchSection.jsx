import { Link } from "react-router-dom";
import { serviceSearchTargets } from "../data/siteContent";

function LocalSearchSection() {
  return (
    <section className="bg-white px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">
            Aranan Hizmetler
          </p>
          <h2 className="text-2xl font-bold text-slate-900 md:text-4xl">
            Kağızman'da en çok aranan tesisat hizmetleri için ayrı içerikler
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
            Kullanıcılar genelde marka adıyla değil, ihtiyaca göre arama yapıyor.
            Bu yüzden Kağızman tesisat, Kağızman su tesisatı, Kağızman doğalgaz
            tesisatı, Kağızman sıhhi tesisat ve Kağızman petek döşeme gibi
            aramalara karşılık gelen hizmet başlıklarımızı açık şekilde sunuyoruz.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {serviceSearchTargets.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
              <Link
                to={item.linkTo}
                className="mt-5 inline-flex text-sm font-semibold text-orange-500 transition hover:text-orange-600 hover:underline"
              >
                {item.linkLabel}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocalSearchSection;
