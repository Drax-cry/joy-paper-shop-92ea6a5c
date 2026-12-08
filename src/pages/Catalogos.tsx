import { Crumbs, PageHero } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { categories } from "@/data/products";
import { mailto, useSite } from "@/lib/site";

// Ainda não há PDFs no projeto: o catálogo é pedido por e-mail
const Catalogos = () => {
  const { t, s, categoryName, categoryText } = useSite();
  return (
    <Layout page="catalogs">
      <PageHero title={t("catalogs.title")} sub={s.catSoon} banner="/images/banners/diversos.jpg">
        <Crumbs items={[[t("nav.catalogs")]]} />
      </PageHero>
      <section className="s soft">
        <div className="wrap">
          <div className="three">
            {categories.map((c) => (
              <article key={c.id}>
                <h3>{categoryName(c.slug)}</h3>
                <p>{categoryText(c.slug)}</p>
                <a className="btn n mt" href={mailto(`${t("nav.catalogs")} - ${categoryName(c.slug)}`)}>
                  {s.ask}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Catalogos;
