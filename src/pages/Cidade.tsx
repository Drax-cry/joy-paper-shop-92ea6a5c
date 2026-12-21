import { useParams } from "react-router-dom";
import { CategoryCards, Crumbs, Head, PageHero, QuoteSection } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { cityLabels, getCity } from "@/data/cities";
import { useSite } from "@/lib/site";
import NotFound from "./NotFound";

const Cidade = () => {
  const { city: slug = "" } = useParams();
  const { s, lang, seo, to } = useSite();
  const city = getCity(lang, slug);
  if (!city) return <NotFound />;
  const labels = cityLabels[city.lang];

  return (
    <Layout page="city" param={city.slug}>
      <PageHero title={city.title} sub={city.intro} banner="/images/banners/mascaramento-automotivo.jpg">
        <Crumbs items={[[seo.dist.title, to("distributors")], [city.name]]} />
      </PageHero>
      <section className="s">
        <div className="wrap">
          <Head title={city.name} sub={s.sell.only} />
          {city.about.map((text) => (
            <p key={text} className="sub">
              {text}
            </p>
          ))}
          <div className="notice">
            <h3>{labels.areas}</h3>
            <p>{labels.areasText}</p>
            <ul>
              {city.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="s soft">
        <div className="wrap">
          <Head title={s.oneSupplier} />
          <CategoryCards />
        </div>
      </section>
      <QuoteSection />
    </Layout>
  );
};

export default Cidade;
