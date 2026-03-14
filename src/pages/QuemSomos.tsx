import { Target, Eye, Heart, Award, Users, TrendingUp, Globe, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const QuemSomos = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-blue-dark opacity-90" />
        <div className="container-custom relative">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              {t("about.badge")}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              {t("about.history")}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {t("about.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("about.historyTitle")}
            </h2>
            <p className="text-lg text-accent font-semibold">
              {t("about.description")}
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
            <p>{t("about.historyText1")}</p>
            <p>{t("about.historyText2")}</p>
            <p>{t("about.historyText3")}</p>
            <p className="font-semibold text-foreground">{t("about.historyText4")}</p>
            <p className="italic text-foreground/80">{t("about.historyText5")}</p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover border-t-4 border-t-accent">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.mission")}</h3>
                <p className="text-muted-foreground">{t("about.missionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-t-4 border-t-accent">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.vision")}</h3>
                <p className="text-muted-foreground">{t("about.visionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-t-4 border-t-accent">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: t("about.differential1") },
              { icon: Users, title: t("about.differential2") },
              { icon: TrendingUp, title: t("about.differential3") },
              { icon: Globe, title: t("about.differential4") },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-lg font-heading font-bold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">23+</p>
              <p className="text-primary-foreground/80">{t("about.yearsExperience")}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">500+</p>
              <p className="text-primary-foreground/80">{t("about.satisfiedClients")}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">1000+</p>
              <p className="text-primary-foreground/80">{t("about.availableProducts")}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">98%</p>
              <p className="text-primary-foreground/80">{t("about.satisfaction")}</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QuemSomos;
