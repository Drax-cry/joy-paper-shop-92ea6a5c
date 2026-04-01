import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categories, companyInfo } from "@/data/products";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.about"), path: "/quem-somos" },
    { name: t("nav.contact"), path: "/contato" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-accent shadow-lg">
      {/* Top bar */}
      <div className="bg-accent/90 border-b border-accent-foreground/10">
        <div className="container-custom py-2">
          <div className="flex items-center justify-between text-sm text-accent-foreground/80">
            <div className="flex items-center gap-4">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Phone className="h-3 w-3" />
                {companyInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-accent-foreground/80">{companyInfo.workingHours.weekdays}</span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/images/logo-alec.png" alt="AlecEuropa" className="h-10 w-10 rounded-lg object-cover" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-heading font-bold text-accent-foreground">
                {companyInfo.name}
              </h1>
              <p className="text-xs text-accent-foreground/70">Mascaramento & Pintura</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 1).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-primary text-primary-foreground"
                    : "text-accent-foreground hover:bg-accent-foreground/10"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Products Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 px-4 py-2 rounded-md font-medium text-accent-foreground hover:bg-accent-foreground/10 transition-colors">
                  {t("nav.products")}
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-card">
                {categories.map((category) => (
                  <DropdownMenuItem key={category.id} asChild>
                    <Link
                      to={`/produtos/${category.slug}`}
                      className="w-full cursor-pointer"
                    >
                      {category.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-primary text-primary-foreground"
                    : "text-accent-foreground hover:bg-accent-foreground/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.alecpaper.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <span className="text-base">🇧🇷</span>
              <span>AlecPaper Brasil</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
            </a>
            <Button asChild className="btn-accent">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("nav.requestQuote")}
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-accent-foreground"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-accent border-t border-accent-foreground/10 animate-fade-in">
          <nav className="container-custom py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 rounded-md font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-primary text-primary-foreground"
                    : "text-accent-foreground hover:bg-accent-foreground/10"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Products */}
            <div className="border-t border-accent-foreground/10 pt-2 mt-2">
              <span className="px-4 py-2 text-accent-foreground/70 text-sm font-medium">
                {t("nav.products")}
              </span>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/produtos/${category.slug}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-accent-foreground hover:bg-accent-foreground/10 rounded-md transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>

            <Button asChild className="btn-accent mt-4">
              <a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("nav.requestQuote")}
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
