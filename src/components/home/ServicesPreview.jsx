import { Link } from "react-router-dom";

function ServicesPreview() {
  return (
    <section className="bg-slate-100 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-3xl font-bold text-slate-900">
          Hizmetlerimiz
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-semibold">Su Tesisatı</h3>
            <p className="text-slate-600">
              Ev ve iş yerleri için profesyonel su tesisatı çözümleri.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-semibold">Kombi Bakımı</h3>
            <p className="text-slate-600">
              Düzenli bakım ve arıza kontrol hizmetleri.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-semibold">Petek Temizleme</h3>
            <p className="text-slate-600">
              Verimli ısınma için profesyonel petek temizleme işlemleri.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/hizmetler"
            className="inline-block rounded bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Tüm Hizmetleri Gör
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;