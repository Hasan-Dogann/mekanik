import { aboutContent, serviceCategories } from "../data/siteContent";

function AboutSection() {
  return (
    <section id="about" className="bg-white px-4 py-16 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">
            {aboutContent.title}
          </p>
          <h2 className="mb-5 text-2xl font-bold text-slate-900 md:text-4xl">
            Yerel deneyimle pratik ve güven veren tesisat hizmeti
          </h2>
          <p className="max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            {aboutContent.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {serviceCategories.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                Misyonumuz
              </h3>
              <p className="text-sm leading-7 text-slate-600 md:text-base">
                {aboutContent.mission}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                Vizyonumuz
              </h3>
              <p className="text-sm leading-7 text-slate-600 md:text-base">
                {aboutContent.vision}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {aboutContent.values.map((value) => (
            <article
              key={value.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-orange-500">
                Yaklaşımımız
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
      </div>
    </section>
  );
}

export default AboutSection;
