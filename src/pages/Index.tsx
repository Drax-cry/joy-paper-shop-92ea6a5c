import { Link } from "react-router-dom";
import { ArrowRight, Phone, MapPin, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { categories, products, companyInfo } from "@/data/products";
import { categoryNameKey, categoryDescKey } from "@/lib/categoryI18n";

const Index = () => {
  const { t } = useTranslation();
  const featuredProducts = products.slice(0, 8);
  const mainCategories = categories.filter(c => ["mascaramento-automotivo", "filtros-cabine", "plastico-filme-capas"].includes(c.slug));
  const quoteSubject = encodeURIComponent(t("nav.requestQuote"));
  const quoteBody = encodeURIComponent(`${t("productPage.emailGreeting")}\n\n${t("productPage.emailIntro")}\n\n${t("productPage.emailThanks")}`);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-primary overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />

        <div className="container-custom relative py-24 md:py-32 w-full">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block bg-accent text-accent-foreground px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] mb-8">
              {t("hero.badge")}
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-primary-foreground leading-[1.05] tracking-tight mb-8">
              {t("hero.title")}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-4 max-w-2xl leading-relaxed">
              {t("hero.subtitle")}
            </p>
            <p className="flex items-start gap-2 text-base text-primary-foreground/90 mb-3 max-w-2xl">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span>
                <strong className="text-accent">{t("seo.andalusia")}</strong>
              </span>
            </p>
            <p className="flex items-start gap-2 text-base text-primary-foreground/90 mb-3 max-w-2xl">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span>
                <strong className="text-accent">{t("seo.portugal")}</strong>
                <br />
                {t("seo.france")} · {t("seo.morocco")}
              </span>
            </p>
            <p className="flex items-start gap-2 text-base text-primary-foreground/90 mb-10 max-w-2xl">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span>
                {t("seo.forRetailers")}
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-accent text-base px-8 py-6 font-bold uppercase tracking-widest">
                <a href={`mailto:${companyInfo.email}?subject=${quoteSubject}&body=${quoteBody}`}>
                  {t("nav.requestQuote")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base px-8 py-6 font-bold uppercase tracking-widest border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/produtos/mascaramento-automotivo">
                  {t("products.viewAll")}
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating stats bar */}
        <div className="hidden md:flex absolute bottom-0 right-0 lg:right-12 bg-background shadow-2xl z-10">
          <div className="p-8 border-r border-border">
            <p className="text-4xl font-heading font-extrabold text-primary">25+</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{t("home.yearsBrazil")}</p>
          </div>
          <div className="p-8 bg-accent">
            <p className="text-4xl font-heading font-extrabold text-accent-foreground">6+</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent-foreground/70 mt-1">{t("home.yearsEurope")}</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-foreground tracking-tight uppercase">
                {t("categories.title")}
              </h2>
              <div className="h-1.5 w-24 bg-accent mt-4" />
            </div>
            <p className="text-muted-foreground max-w-md">
              {t("categories.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mainCategories.map((category) => (
              <Link
                key={category.id}
                to={`/produtos/${category.slug}`}
                className="group relative overflow-hidden aspect-[4/5] flex flex-col justify-end p-8 bg-primary"
              >
                <img
                  src={category.image}
                  alt={t(categoryNameKey(category.slug))}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-heading font-extrabold text-primary-foreground uppercase tracking-tight mb-3">
                    {t(categoryNameKey(category.slug))}
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-5 line-clamp-2">
                    {t(categoryDescKey(category.slug))}
                  </p>
                  <span className="text-accent font-bold text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t("categories.viewProducts")}
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="/images/about-alec-europa.png"
                  alt="Alec Europa"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* decorative tape strips */}
              <div className="absolute -top-3 -left-3 w-24 h-3 bg-primary hidden md:block" />
              <div className="absolute -bottom-3 -right-3 w-3 h-24 bg-primary hidden md:block" />

              <div className="absolute -bottom-6 -left-6 bg-accent p-6 shadow-xl">
                <p className="text-4xl font-heading font-extrabold text-accent-foreground">6+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-accent-foreground/70 mt-1">{t("home.yearsEurope")}</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-primary p-6 shadow-xl">
                <p className="text-4xl font-heading font-extrabold text-accent">25+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground/70 mt-1">{t("home.yearsBrazil")}</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-block bg-accent text-accent-foreground px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] mb-6">
                {t("about.badge")}
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-foreground tracking-tight uppercase mb-6">
                {t("about.title")}
              </h2>
              <div className="h-1 w-16 bg-accent mb-6" />
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                {t("home.aboutShort")}
              </p>
              <Button asChild className="btn-accent uppercase tracking-widest font-bold">
                <Link to="/quem-somos">
                  {t("about.learnMore")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-foreground tracking-tight uppercase">
                {t("products.title")}
              </h2>
              <div className="h-1.5 w-24 bg-accent mt-4 mb-4" />
              <p className="text-muted-foreground max-w-2xl">
                {t("products.subtitle")}
              </p>
            </div>
            <Link
              to="/produtos/mascaramento-automotivo"
              className="text-foreground font-bold text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2 hover:gap-3 transition-all border-b-2 border-accent pb-1"
            >
              {t("products.viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/produto/${product.id}`}
                className="group block"
              >
                <div className="aspect-square bg-white border border-border/60 mb-4 flex items-center justify-center p-6 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-heading font-bold text-sm md:text-base text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="h-0.5 w-8 bg-accent mt-2 group-hover:w-full transition-all duration-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute bottom-0 right-0 text-[14rem] md:text-[20rem] font-heading font-extrabold text-primary-foreground/[0.04] leading-none select-none translate-y-1/3 pointer-events-none">
          ALEC
        </div>
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="inline-block bg-accent text-accent-foreground px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] mb-6">
                {t("contact.location")}
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight uppercase mb-8">
                {t("contact.locationSubtitle")}
              </h2>

              <div className="space-y-8 mb-10">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold mb-2 text-sm uppercase tracking-widest text-accent">{t("contact.address")}</h4>
                    <p className="text-primary-foreground/80">
                      {companyInfo.address.street}, {companyInfo.address.neighborhood}
                      <br />
                      {companyInfo.address.city} - {companyInfo.address.state}, {companyInfo.address.zip}
                    </p>
                    <p className="mt-3 text-primary-foreground/90">
                      <strong className="text-accent">{t("seo.andalusia")}</strong>
                      <br />
                      {t("seo.andalusiaLong")}
                    </p>
                    <p className="mt-3 text-primary-foreground/90">
                      <strong className="text-accent">{t("seo.portugal")}</strong>
                      <br />
                      {t("seo.portugalLong")}
                    </p>
                    <p className="mt-3 text-primary-foreground/90">
                      <strong className="text-accent">{t("seo.france")}</strong>
                      <br />
                      {t("seo.franceLong")}
                    </p>
                    <p className="mt-3 text-primary-foreground/90">
                      <strong className="text-accent">{t("seo.morocco")}</strong>
                      <br />
                      {t("seo.moroccoLong")}
                    </p>

                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold mb-2 text-sm uppercase tracking-widest text-accent">{t("contact.phone")}</h4>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-primary-foreground/80 hover:text-accent transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <Button asChild className="btn-accent uppercase tracking-widest font-bold">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${companyInfo.address.street}, ${companyInfo.address.city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("home.viewMaps")}
                  <MapPin className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="aspect-video lg:aspect-square overflow-hidden bg-muted border-4 border-primary-foreground/10 shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2983.295443967461!2d-8.501708200000001!3d41.606122500000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd25aab4bea0bd7b%3A0x168673feec6d446e!2sTv.%20De%20S%C3%A3o%20Jos%C3%A9%2011%2C%204730-325!5e0!3m2!1spt-PT!2spt!4v1775413455238!5m2!1spt-PT!2spt"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização AlecEuropa"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent section-padding">
        <div className="container-custom text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-accent-foreground mb-6 uppercase tracking-tight">
            {t("hero.cta")}
          </h2>
          <p className="text-accent-foreground/80 mb-10 text-lg leading-relaxed">
            {t("hero.subtitle")}
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-10 py-6 font-bold uppercase tracking-widest">
            <a href={`mailto:${companyInfo.email}?subject=${quoteSubject}&body=${quoteBody}`}>
              {t("nav.requestQuote")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
