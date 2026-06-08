import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";
import HeroSection from "../components/HeroSection";
import LocalCoverageSection from "../components/LocalCoverageSection";
import LocalSearchSection from "../components/LocalSearchSection";
import SeoHead from "../components/SeoHead";
import Services from "./Services";
import { seoDefaults, serviceCategories, siteSettings } from "../data/siteContent";
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildServicesItemListSchema,
} from "../utils/structuredData";

function Home() {
  return (
    <div className="bg-slate-50">
      <SeoHead
        title={`${seoDefaults.title} | ${siteSettings.companyName}`}
        description={seoDefaults.description}
        keywords={[...seoDefaults.keywords, ...serviceCategories]}
        structuredData={[
          buildLocalBusinessSchema(),
          buildFaqSchema(),
          buildServicesItemListSchema(),
        ]}
      />
      <HeroSection />
      <AboutSection />
      <LocalCoverageSection />
      <LocalSearchSection />
      <Services isHomepage />
      <FaqSection />
      <ContactSection />
    </div>
  );
}

export default Home;
