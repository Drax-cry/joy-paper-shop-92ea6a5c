import { Address, Crumbs, Head, MapFrame, PageHero, SpainNotice } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import QuoteForm from "@/components/QuoteForm";
import { companyInfo } from "@/data/products";
import { useSite } from "@/lib/site";

const Contato = () => {
  const { t, s } = useSite();
  const rows = [
    [t("contact.address"), <Address key="a" />],
    [t("contact.phone"), <a key="p" href={`tel:${companyInfo.phone.replace(/ /g, "")}`}>{companyInfo.phone}</a>],
    [t("contact.email"), <a key="e" href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>],
    [t("contact.weekdays"), companyInfo.workingHours.weekdays],
    [t("contact.saturday"), companyInfo.workingHours.saturday],
    [t("contact.sunday"), t("contact.closed")],
  ] as const;

  return (
    <Layout page="contact">
      <PageHero title={t("contact.title")} sub={s.sell.only} banner="/images/banners/contato.jpg">
        <Crumbs items={[[t("nav.contact")]]} />
      </PageHero>
      <section className="s soft">
        <div className="wrap split top-align">
          <div>
            <Head title={t("contact.info")} />
            <dl className="mt">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Head title={t("contact.form.title")} />
            <div className="mt">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
      <section className="s">
        <div className="wrap">
          <Head kicker={t("contact.location")} title={s.markets} />
          <SpainNotice />
          <MapFrame />
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
