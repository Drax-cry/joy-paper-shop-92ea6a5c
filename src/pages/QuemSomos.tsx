import { Target, Eye, Heart, Award, Users, TrendingUp, Globe, ArrowRight, Building2, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { companyInfo } from "@/data/products";

const QuemSomos = () => {
  const { t } = useTranslation();

  const brazilRegions = [
    { name: "Norte", states: "AC, AP, AM, PA, RO, RR, TO" },
    { name: "Nordeste", states: "AL, BA, CE, MA, PB, PE, PI, RN, SE" },
    { name: "Centro-Oeste", states: "DF, GO, MT, MS" },
    { name: "Sudeste", states: "ES, MG, RJ, SP" },
    { name: "Sul", states: "PR, RS, SC" },
  ];

  const portugalRegions = [
    { name: "Norte", states: "Porto, Braga, Viana do Castelo, Vila Real, Bragança" },
    { name: "Centro", states: "Coimbra, Aveiro, Leiria, Viseu, Guarda, Castelo Branco" },
    { name: "Lisboa", states: "Lisboa, Setúbal" },
    { name: "Alentejo", states: "Évora, Beja, Portalegre, Santarém" },
    { name: "Algarve", states: "Faro" },
    { name: "Açores", states: "Arquipélago dos Açores" },
    { name: "Madeira", states: "Arquipélago da Madeira" },
  ];

  const franceRegions = [
    { name: "Norte", states: "Hauts-de-France, Normandía, Isla de Francia, Gran Este" },
    { name: "Oeste", states: "Bretaña, Países del Loira, Centro-Valle del Loira" },
    { name: "Este", states: "Auvernia-Ródano-Alpes, Borgoña-Franco Condado" },
    { name: "Sur", states: "Occitania, Provenza-Alpes-Costa Azul, Nueva Aquitania, Córcega" },
  ];

  const moroccoRegions = [
    { name: "Norte", states: "Tánger-Tetuán-Alhucemas, Rabat-Salé-Kénitra, Fez-Mequinez, Oriental" },
    { name: "Centro", states: "Casablanca-Settat, Béni Mellal-Khénifra, Drâa-Tafilalet" },
    { name: "Sur", states: "Marrakech-Safi, Souss-Massa, Laâyoune-Sakia El Hamra, Dakhla-Oued Ed-Dahab" },
  ];

  const groupCompanies = [
    {
      name: "Alec Paper",
      region: t("quemSomos.groupBrazil"),
      desc: t("quemSomos.alecPaperDesc"),
      accent: "bg-accent",
    },
    {
      name: "Flowmax",
      region: t("quemSomos.groupBrazil"),
      desc: t("quemSomos.flowmaxDesc"),
      accent: "bg-primary",
    },
    {
      name: "AlecEuropa",
      region: t("quemSomos.groupEurope"),
      desc: t("quemSomos.alecEuropaDesc"),
      accent: "bg-accent",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-24 md:py-36 overflow-hidden">
        <img
          src="/images/banners/quem-somos.jpg"
          alt="Brasil e Europa"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/80" />
        <div className="container-custom relative text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <span className="inline-block px-5 py-1.5 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              {t("about.badge")}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
              {t("about.history")}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {t("about.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* History Section - Timeline style */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <span className="inline-block px-4 py-1 bg-accent/20 text-accent text-sm font-semibold rounded-full mb-4">
                {t("about.historyTitle")}
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                {t("about.description")}
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                <p>{t("about.historyText1")}</p>
                <p>{t("about.historyText2")}</p>
                <p>{t("about.historyText3")}</p>
              </div>
            </div>

            {/* Right: Stats highlight */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary rounded-2xl p-8 text-center shadow-xl">
                <p className="text-5xl font-heading font-bold text-accent mb-2">25+</p>
                <p className="text-primary-foreground/80 text-sm">{t("home.yearsBrazil")}</p>
              </div>
              <div className="bg-accent rounded-2xl p-8 text-center shadow-xl">
                <p className="text-5xl font-heading font-bold text-accent-foreground mb-2">6+</p>
                <p className="text-accent-foreground/80 text-sm">{t("home.yearsEurope")}</p>
              </div>
              <div className="bg-secondary rounded-2xl p-8 text-center shadow-xl col-span-2">
                <p className="text-5xl font-heading font-bold text-accent mb-2">500+</p>
                <p className="text-muted-foreground text-sm">{t("about.satisfiedClients")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("quemSomos.guideTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("quemSomos.guideSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-accent" />
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.mission")}</h3>
                <p className="text-muted-foreground">{t("about.missionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-primary" />
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.vision")}</h3>
                <p className="text-muted-foreground">{t("about.visionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-accent" />
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.values")}</h3>
                <p className="text-muted-foreground">{t("about.valuesText")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("about.differentials")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("quemSomos.differentialsSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: t("about.differential1"), color: "bg-accent/20 text-accent" },
              { icon: Users, title: t("about.differential2"), color: "bg-primary/20 text-primary" },
              { icon: TrendingUp, title: t("about.differential3"), color: "bg-accent/20 text-accent" },
              { icon: Globe, title: t("about.differential4"), color: "bg-primary/20 text-primary" },
            ].map((item, index) => (
              <div key={index} className="group text-center p-6 rounded-2xl hover:bg-secondary transition-colors duration-300">
                <div className={`w-20 h-20 ${item.color.split(" ")[0]} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`h-10 w-10 ${item.color.split(" ")[1]}`} />
                </div>
                <h3 className="text-lg font-heading font-bold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grupo Alec */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-accent/20 text-accent text-sm font-semibold rounded-full mb-4">
              {t("quemSomos.groupTitle")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("quemSomos.groupTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("quemSomos.groupSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {groupCompanies.map((c) => (
              <Card key={c.name} className="card-hover border-none shadow-lg overflow-hidden">
                <div className={`h-2 ${c.accent}`} />
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-2xl font-heading font-bold">{c.name}</h3>
                  </div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent mb-4">
                    {c.region}
                  </span>
                  <p className="text-muted-foreground leading-relaxed">{c.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Onde Atendemos */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-accent/20 text-accent text-sm font-semibold rounded-full mb-4">
              {t("quemSomos.coverageTitle")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("quemSomos.coverageTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("quemSomos.coverageSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Brasil */}
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-accent" />
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold">{t("quemSomos.brazilRegions")}</h3>
                    <p className="text-sm text-muted-foreground">Alec Paper · Flowmax</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {brazilRegions.map((r) => (
                    <li key={r.name} className="border-l-2 border-accent pl-4">
                      <p className="font-heading font-semibold text-foreground">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.states}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Portugal */}
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-primary" />
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold">{t("quemSomos.portugalRegions")}</h3>
                    <p className="text-sm text-muted-foreground">AlecEuropa</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {portugalRegions.map((r) => (
                    <li key={r.name} className="border-l-2 border-primary pl-4">
                      <p className="font-heading font-semibold text-foreground">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.states}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* França */}
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-accent" />
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold">{t("quemSomos.franceRegions")}</h3>
                    <p className="text-sm text-muted-foreground">AlecEuropa</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {franceRegions.map((r) => (
                    <li key={r.name} className="border-l-2 border-accent pl-4">
                      <p className="font-heading font-semibold text-foreground">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.states}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Marrocos */}
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="h-2 bg-primary" />
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold">{t("quemSomos.moroccoRegions")}</h3>
                    <p className="text-sm text-muted-foreground">AlecEuropa</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {moroccoRegions.map((r) => (
                    <li key={r.name} className="border-l-2 border-primary pl-4">
                      <p className="font-heading font-semibold text-foreground">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.states}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            {t("quemSomos.ctaTitle")}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {t("quemSomos.ctaText")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-accent text-lg px-8">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("nav.requestQuote")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QuemSomos;
