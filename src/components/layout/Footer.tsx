import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube } from "lucide-react";
import { useTranslation } from "react-i18next";
import { categories, companyInfo } from "@/data/products";
import { categoryNameKey } from "@/lib/categoryI18n";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo-alec.png" alt="AlecEuropa" className="h-10 w-10 rounded-lg object-cover" />
              <div>
                <h3 className="text-lg font-heading font-bold">{companyInfo.name}</h3>
                <p className="text-xs text-primary-foreground/70">{t("footer.tagline")}</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm mb-4">
              {t("footer.description")}
            </p>
            <div className="flex gap-3">
              <a
                href={companyInfo.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={companyInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={companyInfo.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">{t("footer.categories")}</h4>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/produtos/${category.slug}`}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {t(categoryNameKey(category.slug))}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/produtos/mascaramento-automotivo"
                  className="text-accent font-medium text-sm hover:underline"
                >
                  {t("common.seeMore")} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  to="/quem-somos"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  to="/catalogos"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.catalogs")}
                </Link>
              </li>
              <li>
                <Link
                  to="/contato"
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">{t("footer.contactUs")}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/80">
                  {companyInfo.address.street}, {companyInfo.address.neighborhood}
                  <br />
                  {companyInfo.address.city} - {companyInfo.address.state}
                  <br />
                  CEP: {companyInfo.address.zip}
                  <br />
                  <span className="text-accent font-semibold">{t("seo.andalusia")}</span>
                  <br />
                  <span className="text-accent font-semibold">{t("seo.portugal")}</span>
                  <br />
                  <span className="text-accent font-semibold">{t("seo.france")}</span>
                  <br />
                  <span className="text-accent font-semibold">{t("seo.morocco")}</span>
                </span>

              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div className="text-sm text-primary-foreground/80">
                  <p>{t("contact.weekdays")}: {companyInfo.workingHours.weekdays}</p>
                  <p>{t("contact.saturday")}: {companyInfo.workingHours.saturday}</p>
                  <p>{t("contact.sunday")}: {companyInfo.workingHours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>© {new Date().getFullYear()} {companyInfo.name}. {t("footer.rights")}</p>
            <p>{t("footer.developed")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
