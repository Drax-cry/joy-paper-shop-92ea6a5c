import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { getProductsByCategory, getCategoryBySlug, categories } from "@/data/products";
import { categoryNameKey, categoryDescKey } from "@/lib/categoryI18n";

const Categoria = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug || "");
  const products = getProductsByCategory(slug || "");

  if (!category) {
    return (
      <Layout>
        <div className="section-padding">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-heading font-bold mb-4">{t("categoryPage.notFound")}</h1>
            <Link to="/" className="text-accent hover:underline">
              {t("categoryPage.backHome")}
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const catName = t(categoryNameKey(category.slug));
  const catDesc = t(categoryDescKey(category.slug));

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative bg-primary py-20 md:py-28">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${category.banner}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/70 to-primary/50" />
        <div className="container-custom relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-6">
            <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1">
              <Home className="h-4 w-4" />
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-primary-foreground">{catName}</span>
          </nav>

          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
              {catName}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {catDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Categories */}
            <aside className="lg:w-64 shrink-0">
              <div className="sticky top-24">
                <h3 className="font-heading font-bold text-lg mb-4">{t("categoryPage.sidebar")}</h3>
                <nav className="space-y-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/produtos/${cat.slug}`}
                      className={`block px-4 py-2 rounded-lg transition-colors ${
                        cat.slug === slug
                          ? "bg-accent text-accent-foreground font-semibold"
                          : "hover:bg-muted"
                      }`}
                    >
                      {t(categoryNameKey(cat.slug))}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  {t("categoryPage.productsCount", { count: products.length })}
                </p>
              </div>

              {products.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/produto/${product.id}`}
                      className="group"
                    >
                      <Card className="overflow-hidden card-hover h-full">
                        <div className="aspect-square overflow-hidden bg-muted/30">
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-heading font-semibold text-sm md:text-base line-clamp-2 group-hover:text-accent transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-muted-foreground text-xs md:text-sm mt-2 line-clamp-2">
                            {product.description}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    {t("categoryPage.noProducts")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Categoria;