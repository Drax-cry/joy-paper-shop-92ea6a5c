import { CategoryCards, Crumbs, Head, PageHero, QuoteSection, SpainNotice } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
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
  const { s, seo } = useSite();
  const d = seo.dist;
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
