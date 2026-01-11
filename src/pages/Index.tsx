import { Link } from "react-router-dom";
import { ArrowRight, Phone, MapPin, Download, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { categories, products, companyInfo } from "@/data/products";

const Index = () => {
  const featuredProducts = products.slice(0, 8);
  const mainCategories = categories.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-blue-dark opacity-90" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=800&fit=crop")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container-custom relative py-20 md:py-32">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              Qualidade Profissional
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
              Excelência em{" "}
              <span className="text-accent">Mascaramento</span> e{" "}
              <span className="text-accent">Pintura</span> Automotiva
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl">
              Há mais de 15 anos fornecendo os melhores produtos para profissionais 
              de pintura automotiva. Qualidade, variedade e atendimento especializado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-accent text-lg px-8">
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/catalogos">
                  Ver Catálogos
                  <Download className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative element */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Nossas Categorias
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Encontre tudo o que você precisa para mascaramento e pintura automotiva profissional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {mainCategories.map((category) => (
              <Link
                key={category.id}
                to={`/produtos/${category.slug}`}
                className="group"
              >
                <Card className="overflow-hidden card-hover h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-heading font-bold text-primary-foreground">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-muted-foreground text-sm mb-3">
                      {category.description}
                    </p>
                    <span className="text-accent font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Ver produtos
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.slice(3).map((category) => (
              <Link
                key={category.id}
                to={`/produtos/${category.slug}`}
                className="group"
              >
                <Card className="card-hover text-center p-4">
                  <h4 className="font-heading font-semibold text-sm group-hover:text-accent transition-colors">
                    {category.name}
                  </h4>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-accent/20 text-accent-foreground text-sm font-semibold rounded-full mb-4">
                Sobre Nós
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Tradição e Qualidade em{" "}
                <span className="text-accent">Produtos para Pintura</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                A {companyInfo.name} nasceu da paixão pelo universo automotivo e da necessidade 
                de oferecer produtos de alta qualidade para profissionais do setor. 
                Ao longo de mais de 15 anos, construímos uma reputação sólida baseada 
                na excelência dos nossos produtos e no atendimento personalizado.
              </p>
              <p className="text-muted-foreground mb-8">
                Trabalhamos com as melhores marcas do mercado e mantemos um estoque 
                diversificado para atender todas as necessidades dos nossos clientes, 
                desde pequenas oficinas até grandes centros automotivos.
              </p>
              <Button asChild>
                <Link to="/quem-somos">
                  Conheça Nossa História
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop"
                  alt="Equipe MasterPaint"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent rounded-xl p-6 shadow-xl">
                <p className="text-4xl font-heading font-bold text-accent-foreground">15+</p>
                <p className="text-sm text-accent-foreground/80">Anos de experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Produtos em Destaque
              </h2>
              <p className="text-muted-foreground max-w-2xl">
                Confira alguns dos nossos produtos mais procurados
              </p>
            </div>
            <Link
              to="/produtos/mascaramento-automotivo"
              className="text-accent font-semibold flex items-center gap-1 hover:gap-2 transition-all mt-4 md:mt-0"
            >
              Ver todos os produtos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/produto/${product.id}`}
                className="group"
              >
                <Card className="overflow-hidden card-hover h-full">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-heading font-semibold text-sm md:text-base line-clamp-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="inline-block px-4 py-1 bg-accent/20 text-accent-foreground text-sm font-semibold rounded-full mb-4">
                Localização
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Como Chegar
              </h2>
              <p className="text-muted-foreground mb-8">
                Visite nossa loja física e conheça de perto todos os nossos produtos. 
                Nossa equipe está pronta para atendê-lo.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">Endereço</h4>
                    <p className="text-muted-foreground">
                      {companyInfo.address.street}, {companyInfo.address.neighborhood}
                      <br />
                      {companyInfo.address.city} - {companyInfo.address.state}, {companyInfo.address.zip}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">Telefone</h4>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <Button asChild className="btn-accent">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${companyInfo.address.street}, ${companyInfo.address.city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no Google Maps
                  <MapPin className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6388!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzgnMTkuNyJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização MasterPaint"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Pronto para fazer seu pedido?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco pelo WhatsApp e solicite seu orçamento. 
            Atendimento rápido e personalizado para profissionais.
          </p>
          <Button asChild size="lg" className="btn-accent text-lg px-8">
            <a
              href={`https://wa.me/${companyInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;