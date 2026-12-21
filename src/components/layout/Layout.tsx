import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { categories, companyInfo } from "@/data/products";
import { languageUrl, useSite, whatsapp } from "@/lib/site";
import { Page } from "@/seo/routes";
import "@/site.css";

const languages = ["pt", "en", "es", "fr"] as const;
const navigation: [Page, string][] = [
  ["home", "nav.home"],
  ["products", "nav.products"],
  ["distributors", ""],
  ["about", "nav.about"],
  ["catalogs", "nav.catalogs"],
  ["contact", "nav.contact"],
];

const distributorsLabel = { es: "Distribuidores", pt: "Distribuidores", en: "Distributors", fr: "Distributeurs" };

interface LayoutProps {
  children: ReactNode;
  page: Page;
  param?: string;
}

const Layout = ({ children, page, param = "" }: LayoutProps) => {
  const { t, s, lang, to, categoryName } = useSite();
  const [open, setOpen] = useState(false);
  const label = (target: Page, key: string) => (key ? t(key) : distributorsLabel[lang]);
  const active = (target: Page) =>
    target === page || (target === "products" && (page === "category" || page === "product"));

  const logo = (
    <Link className="logo" to={to("home")}>
      <strong>ALEC</strong>
      <span>
        Europa
        <br />
        {s.logo}
      </span>
    </Link>
  );

  return (
    <div className="alec">
      <Seo page={page} param={param} />
      <div className="top">
        {s.sell.top} · <b>{s.spain.where}</b>
      </div>

      <header>
        <div className="wrap">
          {logo}
          <nav className={open ? "open" : undefined}>
            {navigation.map(([target, key]) => (
              <Link key={target} to={to(target)} className={[active(target) && "on", target === "home" && "home"].filter(Boolean).join(" ") || undefined} onClick={() => setOpen(false)}>
                {label(target, key)}
              </Link>
            ))}
            <span className="langs in-menu">
              {languages.map((l) => (
                <a key={l} href={languageUrl(l, page === "notfound" || page === "city" ? "home" : page, param)} hrefLang={l} aria-current={l === lang}>
                  {l.toUpperCase()}
                </a>
              ))}
            </span>
          </nav>
          <span className="langs">
            {languages.map((l) => (
              <a key={l} href={languageUrl(l, page === "notfound" || page === "city" ? "home" : page, param)} hrefLang={l} aria-current={l === lang}>
                {l.toUpperCase()}
              </a>
            ))}
          </span>
          <Link className="btn cta" to={to("contact")}>
            {t("nav.requestQuote")}
          </Link>
          <button className="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              {logo}
              <p>{s.sell.footer}</p>
            </div>
            <div>
              <h4>{t("footer.categories")}</h4>
              {categories.map((c) => (
                <Link key={c.id} to={to("category", c.slug)}>
                  {categoryName(c.slug)}
                </Link>
              ))}
            </div>
            <div>
              <h4>{t("footer.quickLinks")}</h4>
              {navigation.map(([target, key]) => (
                <Link key={target} to={to(target)}>
                  {label(target, key)}
                </Link>
              ))}
            </div>
            <div>
              <h4>{t("footer.contactUs")}</h4>
              <p>
                {companyInfo.address.street}
                <br />
                {companyInfo.address.zip} {companyInfo.address.city} ({companyInfo.address.state})
                <br />
                <a href={`tel:${companyInfo.phone.replace(/ /g, "")}`}>{companyInfo.phone}</a>
                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </p>
              <p>
                <b>{s.spain.title}</b>
              </p>
              <a href={companyInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
              <a href={companyInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer">
                Facebook ↗
              </a>
              <a href="https://www.alecpaper.com.br" target="_blank" rel="noopener noreferrer">
                Alec Paper Brasil ↗
              </a>
            </div>
          </div>
          <p className="end">
            © {new Date().getFullYear()} Alec Europa. {t("footer.rights")}
          </p>
        </div>
      </footer>

      <a className="wa" href={whatsapp(t("whatsapp.message"))} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </div>
  );
};

export default Layout;
