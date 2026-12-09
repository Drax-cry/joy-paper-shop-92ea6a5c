import { light } from "@/lib/img";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Crumbs, Head, ProductCards } from "@/components/blocks";
import Layout from "@/components/layout/Layout";
import { companyInfo, getProductById, getProductsByCategory, Product } from "@/data/products";
import { localizeProduct } from "@/lib/productI18n";
import { mailto, useSite } from "@/lib/site";
import NotFound from "./NotFound";

const Detail = ({ source }: { source: Product }) => {
  const { t, lang, to, categoryName } = useSite();
  const product = localizeProduct(source, lang);
  const images = product.images?.length ? product.images : [product.image];
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(0);

  const selected = product.variants?.[variant];
  const item = product.name + (selected ? ` - ${t("productPage.emailSize")}: ${selected.label}` : "");
  const body = [
    t("productPage.emailGreeting"),
    t("productPage.emailIntro"),
    `${t("productPage.emailProduct")}: ${item}`,
    t("productPage.emailFooter"),
    t("productPage.emailThanks"),
  ].join("\n\n");
  const related = getProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <Layout page="product" param={product.id}>
      <section className="s tight">
        <div className="wrap">
          <Crumbs items={[[categoryName(product.category), to("category", product.category)], [product.name]]} />
          <div className="split top-align">
            <div>
              <div className="shot">
                <img src={light(images[image])} alt={product.name} decoding="async" />
              </div>
              {images.length > 1 && (
                <div className="thumbs">
                  {images.map((src, i) => (
                    <button key={src} type="button" onClick={() => setImage(i)} aria-pressed={i === image}>
                      <img src={light(src)} alt={`${product.name} ${i + 1}`} loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <h1 className="product">{product.name}</h1>
              <p className="sub">{product.description}</p>
              {product.variants && (
                <>
                  <p className="k mt">{t("productPage.availableSizes")}</p>
                  <div className="tabs">
                    {product.variants.map((v, i) => (
                      <button key={v.value} type="button" aria-selected={i === variant} onClick={() => setVariant(i)}>
                        {v.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {product.specifications && (
                <>
                  <p className="k mt">{t("productPage.specifications")}</p>
                  <ul className="specs">
                    {product.specifications.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="actions mt">
                <a className="btn y" href={mailto(`${t("productPage.emailSubject")} - ${item}`, body)}>
                  {t("productPage.requestQuote")}
                </a>
                <a className="btn n" href={`tel:${companyInfo.phone.replace(/ /g, "")}`}>
                  {t("productPage.call")}: {companyInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="s soft">
          <div className="wrap">
            <Head title={t("productPage.related")} />
            <ProductCards list={related} />
          </div>
        </section>
      )}
    </Layout>
  );
};

const Produto = () => {
  const { id = "" } = useParams();
  const product = getProductById(id);
  // key: repõe a imagem e a medida escolhidas ao mudar de produto
  return product ? <Detail key={product.id} source={product} /> : <NotFound />;
};

export default Produto;
