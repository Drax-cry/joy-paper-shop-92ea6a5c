import { CategoryCards, Crumbs, PageHero } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { useSite } from "@/lib/site";

const Produtos = () => {
  const { t } = useSite();
  return (
    <Layout page="products">
      <PageHero title={t("nav.products")} sub={t("categories.subtitle")} banner="/images/banners/mascaramento-automotivo.jpg">
        <Crumbs items={[[t("nav.products")]]} />
      </PageHero>
      <section className="s soft">
        <div className="wrap">
          <CategoryCards />
        </div>
      </section>
    </Layout>
  );
};

export default Produtos;
