import { Target, Eye, Heart, Award, Users, TrendingUp, Globe, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { companyInfo } from "@/data/products";

const QuemSomos = () => {
  const { t } = useTranslation();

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
                <p className="text-primary-foreground/80 text-sm">Anos no Brasil</p>
              </div>
              <div className="bg-accent rounded-2xl p-8 text-center shadow-xl">
                <p className="text-5xl font-heading font-bold text-accent-foreground mb-2">6+</p>
                <p className="text-accent-foreground/80 text-sm">Anos na Europa</p>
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
              O que nos guia
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Os pilares que sustentam a nossa atuação no mercado europeu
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
              O que nos diferencia no mercado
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

      {/* CTA Section */}
      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Pronto para trabalhar connosco?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Entre em contacto e descubra como a Alec Europa pode ajudar o seu negócio com produtos de qualidade.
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
