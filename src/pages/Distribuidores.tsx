import { CategoryCards, Crumbs, Head, PageHero, QuoteSection, SpainNotice } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { citiesFor, cityLabels } from "@/data/cities";
import { useSite } from "@/lib/site";

const Cards = ({ items }: { items: string[][] }) => (
  <div className="three">
    {items.map(([title, text]) => (
      <article key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
      </article>
    ))}
  </div>
);

const Distribuidores = () => {
  const { s, seo, lang, to } = useSite();
  const d = seo.dist;
  const zones = citiesFor(lang);
  return (
    <Layout page="distributors">
      <PageHero title={d.title} sub={d.intro} banner="/images/banners/mascaramento-automotivo.jpg">
        <Crumbs items={[[d.title]]} />
      </PageHero>
      <section className="s">
        <div className="wrap">
          <Head title={d.who} sub={s.sell.only} />
          <Cards items={d.whoItems} />
          <SpainNotice />
          {zones.length > 0 && (
            <div className="zones">
              <h3>{cityLabels[zones[0].lang].zones}</h3>
              {zones.map((c) => (
                <Link key={c.slug} to={to("city", c.slug)}>
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="s soft">
        <div className="wrap">
          <Head title={s.oneSupplier} />
          <CategoryCards />
        </div>
      </section>
      <section className="s">
        <div className="wrap">
          <Head title={d.how} />
          <Cards items={d.howItems} />
        </div>
      </section>
      <QuoteSection />
    </Layout>
  );
};

export default Distribuidores;
