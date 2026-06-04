import { Link } from "react-router-dom";

function ContactCta() {
  return (
    <section className="bg-blue-700 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-3xl font-bold">İletişim</h2>
        <p className="max-w-3xl text-lg text-blue-50">
          Bize telefon, WhatsApp veya iletişim formu üzerinden hızlıca
          ulaşabilirsiniz.
        </p>

        <div className="mt-8">
          <Link
            to="/iletisim"
            className="inline-block rounded bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            İletişim Sayfasına Git
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ContactCta;