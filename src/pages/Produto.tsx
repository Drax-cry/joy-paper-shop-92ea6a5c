import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home, Mail, ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { getProductById, getProductsByCategory, companyInfo } from "@/data/products";
import { categoryNameKey } from "@/lib/categoryI18n";
import { localizeProduct } from "@/lib/productI18n";

const Produto = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const sourceProduct = getProductById(id || "");
  const product = sourceProduct ? localizeProduct(sourceProduct, i18n.language) : undefined;
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  
  if (!product) {
    return (
      <Layout>
        <div className="section-padding">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-heading font-bold mb-4">{t("productPage.notFound")}</h1>
            <Link to="/" className="text-accent hover:underline">
              {t("productPage.backHome")}
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4)
    .map((relatedProduct) => localizeProduct(relatedProduct, i18n.language));

  const activeVariant = product.variants?.[selectedVariant] ?? product.variants?.[0];
  const variantText = activeVariant
    ? ` - ${t("productPage.emailSize")}: ${activeVariant.label}`
    : "";
  const emailSubject = encodeURIComponent(`${t("productPage.emailSubject")} - ${product?.name}${variantText}`);
  const emailBody = encodeURIComponent(
    `${t("productPage.emailGreeting")}\n\n${t("productPage.emailIntro")}\n\n${t("productPage.emailProduct")}: ${product?.name}${variantText}\n\n${t("productPage.emailFooter")}\n\n${t("productPage.emailThanks")}`
  );

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="bg-secondary py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1">
              <Home className="h-4 w-4" />
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              to={`/produtos/${product.category}`}
              className="hover:text-accent transition-colors"
            >
              {t(categoryNameKey(product.category))}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Detail */}
      <section className="section-padding">
        <div className="container-custom">
          <Link
            to={`/produtos/${product.category}`}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("productPage.backToCategory")}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-border/60 p-6">
                <img
                  src={allImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-accent ring-2 ring-accent/30"
                          : "border-border hover:border-accent/50"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} - ${index + 1}`}
                        className="w-full h-full object-contain bg-white p-1"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                {product.name}
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                {product.description}
              </p>

              {product.variants && product.variants.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-heading font-semibold text-lg mb-4">
                    {t("productPage.availableSizes")}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map((variant, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedVariant(index)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedVariant === index
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border hover:border-accent/50 text-foreground"
                        }`}
                      >
                        {variant.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.specifications && product.specifications.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-heading font-semibold text-lg mb-4">
                    {t("productPage.specifications")}
                  </h3>
                  <ul className="space-y-2">
                    {product.specifications.map((spec, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <span className="w-2 h-2 bg-accent rounded-full shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="btn-accent flex-1">
                  <a
                    href={`mailto:${companyInfo.email}?subject=${emailSubject}&body=${emailBody}`}
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    {t("productPage.requestQuote")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="flex-1">
                  <a href={`tel:${companyInfo.phone}`}>
                    {t("productPage.call")}: {companyInfo.phone}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <h2 className="text-2xl font-heading font-bold mb-8">
              {t("productPage.related")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/produto/${relatedProduct.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden card-hover h-full bg-white border-border/60">
                    <div className="aspect-square overflow-hidden bg-white border-b border-border/60 p-4 flex items-center justify-center">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-heading font-semibold text-sm line-clamp-2 group-hover:text-accent transition-colors">
                        {relatedProduct.name}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Produto;