import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";
import { companyInfo } from "@/data/products";

const Contato = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cnpj: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xykkyeak", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          cnpj: formData.cnpj,
          message: formData.message,
          _replyto: formData.email,
          _subject: `Nova mensagem de contato de ${formData.name}`,
        }),
      });

      if (response.ok) {
        toast({
          title: t("contact.form.success"),
          description: t("contact.form.successDescription"),
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          cnpj: "",
          message: "",
        });
      } else {
        throw new Error("Erro ao enviar");
      }
    } catch (error) {
      toast({
        title: t("contact.form.error"),
        description: t("contact.form.errorDescription"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("/images/banners/contato.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/70 to-primary/50" />
        <div className="container-custom relative">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-6">
              {t("contact.badge")}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              {t("contact.title")}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {t("contact.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-heading font-bold mb-6">{t("contact.info")}</h2>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">{t("contact.address")}</h4>
                      <p className="text-muted-foreground text-sm">
                        {companyInfo.address.street}, {companyInfo.address.neighborhood}
                        <br />
                        {companyInfo.address.city} - {companyInfo.address.state}
                        <br />
                        CEP: {companyInfo.address.zip}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg shrink-0">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">{t("contact.phone")}</h4>
                      <a
                        href={`tel:${companyInfo.phone}`}
                        className="text-muted-foreground text-sm hover:text-accent transition-colors block"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg shrink-0">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">{t("contact.email")}</h4>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-muted-foreground text-sm hover:text-accent transition-colors block"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg shrink-0">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">{t("contact.hours")}</h4>
                      <div className="text-muted-foreground text-sm">
                        <p>{t("contact.weekdays")}: {companyInfo.workingHours.weekdays}</p>
                        <p>{t("contact.saturday")}: {companyInfo.workingHours.saturday}</p>
                        <p>{t("contact.sunday")}: {companyInfo.workingHours.sunday}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-heading font-bold mb-6">{t("contact.form.title")}</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("contact.form.name")} *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t("contact.form.namePlaceholder")}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("contact.form.email")} *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t("contact.form.emailPlaceholder")}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t("contact.form.phone")} *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={t("contact.form.phonePlaceholder")}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cnpj">{t("contact.form.cnpj")}</Label>
                        <Input
                          id="cnpj"
                          name="cnpj"
                          value={formData.cnpj}
                          onChange={handleChange}
                          placeholder={t("contact.form.cnpjPlaceholder")}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">{t("contact.form.message")} *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t("contact.form.messagePlaceholder")}
                        rows={5}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full btn-accent" disabled={isSubmitting}>
                      {isSubmitting ? (
                        t("contact.form.sending")
                      ) : (
                        <>
                          {t("contact.form.submit")}
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-heading font-bold mb-2">{t("contact.location")}</h2>
            <p className="text-muted-foreground">{t("contact.locationSubtitle")}</p>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6388!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzgnMTkuNyJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização AlecEuropa"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
