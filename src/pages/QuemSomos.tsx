import { Crumbs, Head, PageHero, SpainNotice } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { regions } from "@/data/regions";
import { useSite, whatsapp } from "@/lib/site";

const group = [
  ["Alec Paper", "groupBrazil", "alecPaperDesc"],
  ["Flowmax", "groupBrazil", "flowmaxDesc"],
  ["Alec Europa", "groupEurope", "alecEuropaDesc"],
];

const QuemSomos = () => {
  const { t, s } = useSite();

  return (
    <Layout page="about">
      <PageHero title={s.brazil.title} sub={s.brazil.sub} banner="/images/banners/quem-somos.jpg">
        <Crumbs items={[[t("nav.about")]]} />
      </PageHero>

      <section className="origin">
        <div className="wrap">
          <article>
            <p className="k">{s.brazil.from}</p>
            <h3>{s.brazil.br}</h3>
            <p>{s.brazil.brText}</p>
          </article>
          <span aria-hidden="true">→</span>
          <article>
            <p className="k">{s.brazil.to}</p>
            <h3>{s.brazil.eu}</h3>
            <p>{s.brazil.euText}</p>
          </article>
        </div>
      </section>

      <section className="s">
        <div className="wrap split top-align">
          <div>
            <Head kicker={t("about.historyTitle")} title={t("about.description")} />
            {[1, 2, 3].map((i) => (
              <p key={i} className="mt">
                {t(`about.historyText${i}`)}
              </p>
            ))}
          </div>
          <div className="nums">
            <div>
              <strong>25+</strong>
              {t("home.yearsBrazil")}
            </div>
            <div>
              <strong>6+</strong>
              {t("home.yearsEurope")}
            </div>
            <div className="full">
              <strong>{s.clients}</strong>
              {t("about.satisfiedClients")}
            </div>
          </div>
        </div>
      </section>

      <section className="s soft">
        <div className="wrap">
          <Head title={t("quemSomos.guideTitle")} sub={t("quemSomos.guideSubtitle")} />
          <div className="three">
            {["mission", "vision", "values"].map((key) => (
              <article key={key}>
                <h3>{t(`about.${key}`)}</h3>
                <p>{t(`about.${key}Text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <Head title={t("about.differentials")} sub={t("quemSomos.differentialsSubtitle")} />
          <div className="markets">
            {[1, 2, 3, 4].map((i) => (
              <article key={i}>
                <h3>{t(`about.differential${i}`)}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="s soft">
        <div className="wrap">
          <Head title={t("quemSomos.groupTitle")} sub={t("quemSomos.groupSubtitle")} />
          <div className="three">
            {group.map(([name, region, text]) => (
              <article key={name}>
                <p className="k">{t(`quemSomos.${region}`)}</p>
                <h3>{name}</h3>
                <p>{t(`quemSomos.${text}`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <Head title={t("quemSomos.coverageTitle")} sub={s.spain.coverage} />
          <SpainNotice />
          <div className="regions">
            {Object.entries(regions).map(([key, list]) => (
              <details key={key}>
                <summary>{t(`quemSomos.${key}`)}</summary>
                {list.map(([name, places]) => (
                  <p key={name}>
                    <b>{name}</b>
                    <br />
                    {places}
                  </p>
                ))}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="s quote">
        <div className="wrap">
          <Head title={t("quemSomos.ctaTitle")} sub={t("quemSomos.ctaText")} />
          <a className="btn n mt" href={whatsapp(t("whatsapp.message"))} target="_blank" rel="noopener noreferrer">
            {t("nav.requestQuote")}
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default QuemSomos;
