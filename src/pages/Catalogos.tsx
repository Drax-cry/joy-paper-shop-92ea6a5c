import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";

const catalogs = [
  {
    id: "1",
    name: "Catálogo Geral 2024",
    description: "Catálogo completo com todos os produtos da linha MasterPaint.",
    pages: 48,
    size: "12.5 MB",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2uj8d?w=400&h=300&fit=crop",
  },
  {
    id: "2",
    name: "Linha Mascaramento",
    description: "Fitas, papéis e acessórios para mascaramento automotivo profissional.",
    pages: 16,
    size: "4.2 MB",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    id: "3",
    name: "Linha Abrasivos",
    description: "Lixas, discos e materiais abrasivos de alta performance.",
    pages: 12,
    size: "3.8 MB",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400&h=300&fit=crop",
  },
  {
    id: "4",
    name: "Linha Polimento",
    description: "Boinas, polidores e acessórios para acabamento perfeito.",
    pages: 10,
    size: "2.9 MB",
    image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=400&h=300&fit=crop",
  },
  {
    id: "5",
    name: "Equipamentos e Pistolas",
    description: "Pistolas, coadores e equipamentos para aplicação de tintas.",
    pages: 8,
    size: "2.4 MB",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
  },
  {
    id: "6",
    name: "Filtros para Cabine",
    description: "Filtros de teto, piso e acessórios para cabines de pintura.",
    pages: 6,
    size: "1.8 MB",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
  },
];

const Catalogos = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-blue-dark opacity-90" />
        <div className="container-custom relative">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              Downloads
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Catálogos
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Baixe nossos catálogos em PDF e conheça toda a nossa linha de produtos.
            </p>
          </div>
        </div>
      </section>

      {/* Catalogs Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalogs.map((catalog) => (
              <Card key={catalog.id} className="overflow-hidden card-hover">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={catalog.image}
                    alt={catalog.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 bg-accent/20 rounded-lg shrink-0">
                      <FileText className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg">{catalog.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {catalog.pages} páginas • {catalog.size}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {catalog.description}
                  </p>
                  <Button className="w-full btn-accent" asChild>
                    <a href="#" download>
                      <Download className="mr-2 h-4 w-4" />
                      Baixar PDF
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-heading font-bold mb-4">
                Precisa de um catálogo impresso?
              </h2>
              <p className="text-muted-foreground mb-6">
                Entre em contato conosco e solicite uma versão impressa dos nossos catálogos. 
                Enviamos para todo o Brasil.
              </p>
              <Button asChild>
                <a href="/contato">Solicitar Catálogo Impresso</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Catalogos;