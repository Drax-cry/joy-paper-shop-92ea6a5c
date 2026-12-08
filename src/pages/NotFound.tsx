import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSite } from "@/lib/site";

const NotFound = () => {
  const { t, s, to } = useSite();
  return (
    <Layout page="notfound">
      <section className="s quote err">
        <div className="wrap">
          <strong>404</strong>
          <h2>{s.notFound}</h2>
          <Link className="btn n mt" to={to("home")}>
            {t("categoryPage.backHome")}
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
