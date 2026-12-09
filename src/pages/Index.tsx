import { light } from "@/lib/img";
import { Link } from "react-router-dom";
import { CategoryCards, Head, MapFrame, Markets, ProductCards, QuoteSection, SpainNotice } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { products } from "@/data/products";
import { useSite } from "@/lib/site";

const steps = ["mascaramento-automotivo", "diversos", "filtros-cabine", "boinas"];

const Index = () => {
  const { t, s, to, categoryName } = useSite();
  const stats = [
    ["25+", t("home.yearsBrazil")],
    ["6+", t("home.yearsEurope")],
    ["40 g", "Kraft / m²"],
    ["4 m", categoryName("plastico-filme-capas")],
  ];

  return (
    <Layout page="home">
      <div className="hero">
        <div className="wrap">
          <p className="eyebrow">{s.eyebrow}</p>
          <h1>
            {s.h1a} <em>{s.h1b}</em>
          </h1>
          <p className="lead">{s.lead}</p>
          <div className="actions">
            <Link className="btn y" to={to("distributors")}>
              {s.resell} →
            </Link>
            <Link className="btn o" to={to("products")}>
              {s.line}
            </Link>
          </div>
        </div>
        <figure>
          <img src="/images/banners/mascaramento-automotivo.jpg" alt="Alec Europa" />
        </figure>
      </div>

      <div className="steps">
        <div className="wrap grid4">
          {steps.map((slug, i) => (
            <Link key={slug} to={to("category", slug)}>
              <small>0{i + 1}</small>
              <h3>{s.s[i]}</h3>
              <p>{s.sd[i]}</p>
            </Link>
          ))}
        </div>
      </div>
      <div className="tape" />

      <section className="s soft">
        <div className="wrap">
          <Head kicker={t("categories.title")} title={s.oneSupplier} />
          <CategoryCards />
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <Head title={t("products.title")} sub={t("products.subtitle")} />
          <ProductCards list={products.slice(0, 8)} />
        </div>
      </section>

      <div className="stats">
        <div className="wrap grid4">
          {stats.map(([value, label]) => (
            <div key={value}>
              <strong>{value}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="s soft">
        <div className="wrap split">
          <div className="shot">
            <img src={light("/images/about-alec-europa.png")} alt="Alec Europa" loading="lazy" decoding="async" />
          </div>
          <div>
            <Head kicker={t("about.badge")} title={t("about.title")} sub={t("home.aboutShort")} />
            <Link className="btn n mt" to={to("about")}>
              {t("about.learnMore")}
            </Link>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <Head kicker={t("contact.location")} title={s.markets} />
          <SpainNotice />
          <Markets />
          <MapFrame />
        </div>
      </section>

      <QuoteSection />
    </Layout>
  );
};

export default Index;
