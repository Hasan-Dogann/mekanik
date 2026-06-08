import { Link } from "react-router-dom";
import { Clock3, Flame, MapPin, ShieldCheck } from "lucide-react";
import { homepageContent, siteSettings } from "../data/siteContent";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.22),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_28%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

      <div className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-[1480px] items-center gap-5 px-4 py-6 md:min-h-[calc(100vh-76px)] md:px-6 md:py-8 lg:grid-cols-[1.14fr_0.86fr]">
        <div className="max-w-4xl lg:pr-4">
          <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-300 md:text-xs">
            {homepageContent.eyebrow}
          </p>

          <h1 className="mb-4 max-w-[860px] text-[2rem] font-bold leading-[1.08] text-white sm:text-[2.35rem] md:text-[2.8rem] lg:text-[4rem]">
            {homepageContent.heroTitle}
          </h1>

          <p className="max-w-[760px] text-sm leading-7 text-slate-200 md:text-[15px]">
            {homepageContent.heroDescription}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/hizmetler"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-orange-600"
            >
              {homepageContent.primaryButtonText}
            </Link>

            <a
              href={`tel:${siteSettings.phoneHref}`}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-[13px] font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              {homepageContent.secondaryButtonText}
            </a>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 text-xs text-slate-200 md:text-[13px]">
            {homepageContent.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 text-white shadow-2xl backdrop-blur md:p-5">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-orange-300">
            Neden bizi tercih ediyorlar?
          </p>

          <div className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300">
                <Clock3 size={18} />
              </div>
              <h2 className="mb-2 text-base font-semibold md:text-lg">
                Hızlı geri dönüş
              </h2>
              <p className="text-sm leading-6 text-slate-200">
                Arıza, keşif ve yeni uygulama ihtiyaçlarında süreci geciktirmeden
                net yanıt veriyoruz.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300">
                <ShieldCheck size={18} />
              </div>
              <h2 className="mb-2 text-base font-semibold md:text-lg">
                Temiz ve güvenilir işçilik
              </h2>
              <p className="text-sm leading-6 text-slate-200">
                Uygulama sırasında çalışma alanını korur, anlaşılır ve düzenli bir
                süreç yönetiriz.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300">
                <MapPin size={18} />
              </div>
              <h2 className="mb-2 text-base font-semibold md:text-lg">
                {siteSettings.serviceArea}
              </h2>
              <p className="text-sm leading-6 text-slate-200">
                Kağızman, Kars ve çevresindeki ihtiyaçlara uygun yerel çözümler
                sunuyoruz.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/40 p-4">
            <div className="mb-2.5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300">
                <Flame size={18} />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">
                Hizmet Odağı
              </p>
            </div>
            <p className="text-sm leading-6 text-slate-200">
              Doğalgaz tesisatı, su tesisatı, sıhhi tesisat, petek döşeme, kombi
              alt yapısı, klima, kazan sistemleri ve yerden ısıtma uygulamaları.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
