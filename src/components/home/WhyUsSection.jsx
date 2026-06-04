import { Link } from "react-router-dom";

function WhyUsSection() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-3xl font-bold text-slate-900">Hakkımızda</h2>

        <p className="max-w-3xl text-lg leading-8 text-slate-700">
          Tesisat alanında profesyonel çözümler sunan ekibimiz; hızlı servis,
          güvenilir işçilik ve müşteri memnuniyeti odaklı yaklaşımıyla hizmet
          vermektedir. Modern ekipmanlarımız ve deneyimli kadromuz ile yaşam
          alanlarınıza kalıcı çözümler sunuyoruz.
        </p>

        <div className="mt-8">
          <Link
            to="/hakkimizda"
            className="inline-block rounded bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Devamını Gör
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhyUsSection;