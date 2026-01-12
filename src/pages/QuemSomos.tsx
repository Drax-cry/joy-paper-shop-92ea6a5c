import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { companyInfo } from "@/data/products";

const QuemSomos = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Award,
      title: t("about.differential1"),
      description: t("about.missionText"),
    },
    {
      icon: Users,
      title: t("about.differential2"),
      description: t("about.valuesText"),
    },
    {
      icon: TrendingUp,
      title: t("about.differential3"),
      description: t("about.visionText"),
    },
  ];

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                {t("about.historyText")}
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>{t("about.description")}</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
                  alt="Equipe MasterPaint"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.mission")}</h3>
                <p className="text-muted-foreground">{t("about.missionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{t("about.vision")}</h3>
                <p className="text-muted-foreground">{t("about.visionText")}</p>
              </CardContent>
            </Card>

            <Card className="card-hover">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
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
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">15+</p>
              <p className="text-primary-foreground/80">{t("about.historyText").split(",")[0]}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">500+</p>
              <p className="text-primary-foreground/80">{t("about.differential2")}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">1000+</p>
              <p className="text-primary-foreground/80">{t("nav.products")}</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">98%</p>
              <p className="text-primary-foreground/80">{t("about.differential1")}</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QuemSomos;
