import { faqItems } from "../data/siteContent";

function FaqSection() {
  return (
    <section className="bg-white px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-orange-500">
            Sık Sorulanlar
          </p>
          <h2 className="text-2xl font-bold text-slate-900 md:text-4xl">
            Kağızman ve Kars bölgesindeki hizmetlerimiz hakkında kısa cevaplar
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {faqItems.map((item) => (
            <article
              key={item.question}
              className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                {item.question}
              </h3>
              <p className="text-sm leading-8 text-slate-600 md:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
