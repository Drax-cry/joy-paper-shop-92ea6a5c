import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import { getProductsByCategory, getCategoryBySlug, categories } from "@/data/products";
import { categoryNameKey, categoryDescKey } from "@/lib/categoryI18n";
import { localizeProduct } from "@/lib/productI18n";

const Categoria = () => {
  const { t, i18n } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug || "");
  const products = getProductsByCategory(slug || "").map((product) => localizeProduct(product, i18n.language));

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
      <section className="relative bg-primary py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${category.banner}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
        <div className="container-custom relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary-foreground/60 mb-8">
            <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1">
              <Home className="h-3.5 w-3.5" />
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-accent">{catName}</span>
          </nav>

          <div className="max-w-3xl animate-fade-in">
            <h1 className="section-title text-primary-foreground mb-5">{catName}</h1>
            <span className="rule-accent mb-6" />
            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">{catDesc}</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar - Categories */}
            <aside className="lg:w-64 shrink-0">
              <div className="sticky top-32">
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-4">
                  {t("categoryPage.sidebar")}
                </h3>
                <nav className="border-t border-border">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/produtos/${cat.slug}`}
                      className={`block px-4 py-3 text-xs font-bold uppercase tracking-widest border-b border-border border-l-2 transition-colors ${
                        cat.slug === slug
                          ? "border-l-accent bg-secondary text-foreground"
                          : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/60"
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
              <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {t("categoryPage.productsCount", { count: products.length })}
                </p>
                <span className="h-1 w-16 bg-accent" />
              </div>

              {products.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {products.map((product) => (
                    <Link key={product.id} to={`/produto/${product.id}`} className="group block">
                      <div className="aspect-square bg-white border border-border/60 flex items-center justify-center p-6 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="mt-4 font-heading font-bold text-sm md:text-base line-clamp-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <div className="h-0.5 w-8 bg-accent mt-2 group-hover:w-full transition-all duration-500" />
                      <p className="text-muted-foreground text-xs mt-3 line-clamp-2">{product.description}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">{t("categoryPage.noProducts")}</p>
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