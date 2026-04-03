import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { getProductById, getProductsByCategory, companyInfo } from "@/data/products";

const Produto = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  
  if (!product) {
    return (
      <Layout>
        <div className="section-padding">
          <div className="container-custom text-center">
            <h1 className="text-3xl font-heading font-bold mb-4">Produto não encontrado</h1>
            <Link to="/" className="text-accent hover:underline">
              Voltar para a página inicial
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const variantText = product?.variants && product.variants.length > 0
    ? ` - Medida: ${product.variants[selectedVariant].label}`
    : "";
  const emailSubject = encodeURIComponent(`Orçamento - ${product?.name}${variantText}`);
  const emailBody = encodeURIComponent(
    `Olá!\n\nGostaria de solicitar um orçamento para o seguinte produto:\n\nProduto: ${product?.name}${variantText}\n\nAguardo o vosso contacto.\n\nObrigado.`
  );

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="bg-secondary py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1">
              <Home className="h-4 w-4" />
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              to={`/produtos/${product.category}`}
              className="hover:text-accent transition-colors"
            >
              {product.category.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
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
            Voltar para categoria
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={allImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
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
                        className="w-full h-full object-cover"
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
                    Medidas Disponíveis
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
                    Especificações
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
                    href={`https://wa.me/${companyInfo.whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Solicitar Orçamento
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="flex-1">
                  <a href={`tel:${companyInfo.phone}`}>
                    Ligar: {companyInfo.phone}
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
              Produtos Relacionados
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/produto/${relatedProduct.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden card-hover h-full">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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