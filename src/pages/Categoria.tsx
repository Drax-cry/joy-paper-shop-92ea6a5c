import { Link, useParams } from "react-router-dom";
import { Crumbs, PageHero, ProductCards, QuoteSection } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { categories, getCategoryBySlug, getProductsByCategory } from "@/data/products";
import { useSite } from "@/lib/site";
import { categoryId } from "@/seo/routes";
import NotFound from "./NotFound";

const Categoria = () => {
  const { slug = "" } = useParams();
  const { t, lang, seo, to, categoryName } = useSite();
  const category = getCategoryBySlug(categoryId(lang, slug) ?? "");
  if (!category) return <NotFound />;

  const list = getProductsByCategory(category.slug);
  const copy = seo.categories[category.slug as keyof typeof seo.categories];

  return (
    <Layout page="category" param={category.slug}>
      <PageHero title={categoryName(category.slug)} sub={copy.text} banner={category.banner}>
        <Crumbs items={[[t("nav.products"), to("products")], [categoryName(category.slug)]]} />
      </PageHero>
      <section className="s">
        <div className="wrap side">
          <aside>
            <p className="k">{t("categoryPage.sidebar")}</p>
            {categories.map((c) => (
              <Link key={c.id} to={to("category", c.slug)} className={c.slug === category.slug ? "on" : undefined}>
                {categoryName(c.slug)}
              </Link>
            ))}
          </aside>
          <div>
            <h2>{copy.title}</h2>
            <p className="k mt">{t("categoryPage.productsCount", { count: list.length })}</p>
            <ProductCards list={list} />
          </div>
        </div>
      </section>
      <QuoteSection />
    </Layout>
  );
};

export default Categoria;
