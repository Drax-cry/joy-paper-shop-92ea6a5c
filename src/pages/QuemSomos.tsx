import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import { companyInfo } from "@/data/products";

const QuemSomos = () => {
  const values = [
    {
      icon: Award,
      title: "Qualidade",
      description: "Trabalhamos apenas com produtos de primeira linha, garantindo a satisfação dos nossos clientes.",
    },
    {
      icon: Users,
      title: "Atendimento",
      description: "Nossa equipe é treinada para oferecer o melhor suporte técnico e comercial.",
    },
    {
      icon: TrendingUp,
      title: "Inovação",
      description: "Estamos sempre em busca das melhores novidades do mercado de pintura automotiva.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-blue-dark opacity-90" />
        <div className="container-custom relative">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              Quem Somos
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Nossa História
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Conheça a trajetória da {companyInfo.name} e nossa dedicação ao mercado de pintura automotiva.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Mais de 15 Anos de{" "}
                <span className="text-accent">Excelência</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  A {companyInfo.name} nasceu em 2008 da visão de empreendedores apaixonados 
                  pelo universo automotivo. Identificamos a necessidade do mercado por 
                  produtos de qualidade e atendimento especializado para profissionais 
                  de pintura e funilaria.
                </p>
                <p>
                  Ao longo dos anos, construímos parcerias sólidas com as melhores marcas 
                  do segmento, ampliamos nosso portfólio e investimos constantemente na 
                  capacitação da nossa equipe para oferecer não apenas produtos, mas 
                  soluções completas para nossos clientes.
                </p>
                <p>
                  Hoje, somos referência na região, atendendo oficinas, funilarias e 
                  centros automotivos com a mesma dedicação e compromisso do primeiro dia. 
                  Nossa missão é ser o parceiro de confiança do profissional de pintura.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
                  alt="Equipe MasterPaint"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">Missão</h3>
                <p className="text-muted-foreground">
                  Fornecer produtos de alta qualidade para profissionais de pintura 
                  automotiva, contribuindo para o sucesso dos nossos clientes através 
                  de um atendimento diferenciado.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">Visão</h3>
                <p className="text-muted-foreground">
                  Ser a empresa referência em produtos para mascaramento e pintura 
                  automotiva, reconhecida pela qualidade, inovação e excelência 
                  no atendimento.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">Valores</h3>
                <p className="text-muted-foreground">
                  Ética, transparência, compromisso com a qualidade, respeito 
                  aos clientes e colaboradores, e busca constante pela melhoria 
                  contínua.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Nossos Diferenciais
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              O que nos torna a escolha certa para o seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">15+</p>
              <p className="text-primary-foreground/80">Anos de experiência</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">500+</p>
              <p className="text-primary-foreground/80">Clientes atendidos</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">1000+</p>
              <p className="text-primary-foreground/80">Produtos em estoque</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">98%</p>
              <p className="text-primary-foreground/80">Clientes satisfeitos</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QuemSomos;