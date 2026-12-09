import { light } from "@/lib/img";
import { Fragment, ReactNode } from "react";
import { Link } from "react-router-dom";
import QuoteForm from "@/components/QuoteForm";
import { categories, companyInfo, Category, Product } from "@/data/products";
import { spainRegions } from "@/data/regions";
import { localizeProduct } from "@/lib/productI18n";
import { useSite } from "@/lib/site";

export const Head = ({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) => (
  <>
    {kicker && <p className="k">{kicker}</p>}
    <h2>{title}</h2>
    {sub && <p className="sub">{sub}</p>}
  </>
);

export const Crumbs = ({ items }: { items: [string, string?][] }) => {
  const { t, to } = useSite();
  return (
    <p className="crumbs">
      <Link to={to("home")}>{t("nav.home")}</Link>
      {items.map(([label, href]) => (
        <Fragment key={label}>
          {" › "}
          {href ? <Link to={href}>{label}</Link> : <b>{label}</b>}
        </Fragment>
      ))}
    </p>
  );
};

export const PageHero = ({ title, sub, banner, children }: { title: string; sub: string; banner: string; children?: ReactNode }) => (
  <>
    <div className="page-hero">
      <img src={light(banner)} alt="" decoding="async" />
      <div className="wrap">
        {children}
        <h1>{title}</h1>
        <p className="lead">{sub}</p>
      </div>
    </div>
    <div className="tape" />
  </>
);

const cover = (c: Category) =>
  c.slug === "mascaramento-automotivo" ? "/images/mascaramento/fitas-grupo.png" : c.slug === "boinas" ? c.image : c.banner;

export const CategoryCards = () => {
  const { t, to, categoryName, categoryText } = useSite();
  return (
    <div className="cats">
      {categories.map((c, i) => (
        <Link key={c.id} className={i < 2 ? "cat big" : "cat"} to={to("category", c.slug)}>
          <div className="ph">
            <img src={light(cover(c))} alt={categoryName(c.slug)} loading="lazy" decoding="async" />
          </div>
          <div className="tx">
            <h3>{categoryName(c.slug)}</h3>
            <p>{categoryText(c.slug)}</p>
            <span>{t("categories.viewProducts")}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export const ProductCards = ({ list }: { list: Product[] }) => {
  const { lang, to } = useSite();
  return (
    <div className="prods">
      {list.map((source) => {
        const p = localizeProduct(source, lang);
        return (
          <Link key={p.id} className="prod" to={to("product", p.id)}>
            <div>
              <img src={light(p.image)} alt={p.name} loading="lazy" decoding="async" />
            </div>
            <h3>{p.name}</h3>
          </Link>
        );
      })}
    </div>
  );
};

export const SpainNotice = () => {
  const { s } = useSite();
  return (
    <div className="notice">
      <h3>{s.spain.title}</h3>
      <p>{s.spain.long}</p>
      <ul>
        {spainRegions.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </div>
  );
};

export const Markets = () => {
  const { t, s } = useSite();
  return (
    <div className="markets">
      {["andalusia", "portugal", "france", "morocco"].map((key, i) => (
        <article key={key}>
          <h3>{s.countries[i]}</h3>
          <p>{i === 0 ? s.spain.long : t(`seo.${key}Long`)}</p>
        </article>
      ))}
    </div>
  );
};

export const MapFrame = () => (
  <iframe
    className="map"
    loading="lazy"
    title="Alec Europa — Google Maps"
    referrerPolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps?q=36.7704237,-4.7106648&z=15&output=embed"
  />
);

export const Address = () => (
  <>
    {companyInfo.address.street}
    <br />
    {companyInfo.address.zip} {companyInfo.address.city} ({companyInfo.address.state})
  </>
);

export const QuoteSection = () => {
  const { s } = useSite();
  return (
    <section className="s quote">
      <div className="wrap split">
        <div>
          <h2>{s.quoteTitle}</h2>
          <p className="mt">{s.quoteText}</p>
          <p className="only mt">{s.sell.only}</p>
          <p className="mt">
            <b>{companyInfo.email}</b>
            <br />
            {companyInfo.phone}
            <br />
            <Address />
          </p>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
};
