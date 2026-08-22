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
import { categoryNameKey } from "@/lib/categoryI18n";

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

  const navItemClass = (active: boolean) =>
    `px-4 py-2 text-[12px] font-bold uppercase tracking-[0.15em] transition-colors border-b-2 ${
      active
        ? "border-accent-foreground text-accent-foreground"
        : "border-transparent text-accent-foreground/80 hover:text-accent-foreground hover:border-accent-foreground/40"
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-custom py-2">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-widest font-semibold">
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors"
            >
              <Phone className="h-3 w-3" />
              {companyInfo.phone}
            </a>
            <div className="flex items-center gap-5">
              <span className="hidden md:inline text-primary-foreground/60 normal-case tracking-normal">
                {companyInfo.workingHours.weekdays}
              </span>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-accent">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logo-alec.png"
                alt="ALEC EUROPA"
                className="h-11 w-11 object-cover"
              />
              <div className="hidden sm:block leading-none">
                <h1 className="text-xl font-heading font-extrabold uppercase tracking-tight text-accent-foreground">
                  ALEC EUROPA
                </h1>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-foreground/60">
                  {t("header.tagline")}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.slice(0, 1).map((link) => (
                <Link key={link.path} to={link.path} className={navItemClass(isActive(link.path))}>
                  {link.name}
                </Link>
              ))}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className={`${navItemClass(false)} flex items-center gap-1`}>
                    {t("nav.products")}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-60 bg-card border-2 border-primary/10 rounded-none p-0">
                  {categories.map((category) => (
                    <DropdownMenuItem key={category.id} asChild>
                      <Link
                        to={`/produtos/${category.slug}`}
                        className="w-full cursor-pointer rounded-none px-4 py-3 text-xs font-bold uppercase tracking-widest border-l-2 border-transparent focus:border-accent"
                      >
                        {t(categoryNameKey(category.slug))}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {navLinks.slice(1).map((link) => (
                <Link key={link.path} to={link.path} className={navItemClass(isActive(link.path))}>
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
                className="group flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-[11px] font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors"
              >
                <span>AlecPaper Brasil</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </a>
              <Button
                asChild
                className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 text-[11px] font-bold uppercase tracking-widest px-5 py-2.5 h-auto"
              >
                <a href={`mailto:${companyInfo.email}?subject=${encodeURIComponent("Pedido de Orçamento")}`}>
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
          <div className="lg:hidden border-t border-accent-foreground/10 animate-fade-in">
            <nav className="container-custom py-4 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-1 py-3 text-sm font-bold uppercase tracking-widest border-b border-accent-foreground/10 ${
                    isActive(link.path) ? "text-accent-foreground" : "text-accent-foreground/75"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-foreground/50">
                  {t("nav.products")}
                </span>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/produtos/${category.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2.5 text-sm font-semibold text-accent-foreground/80 hover:text-accent-foreground"
                  >
                    {t(categoryNameKey(category.slug))}
                  </Link>
                ))}
              </div>

              <a
                href="https://www.alecpaper.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 text-[11px] font-bold uppercase tracking-widest"
              >
                AlecPaper Brasil
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <Button
                asChild
                className="mt-3 bg-accent-foreground text-accent hover:bg-accent-foreground/90 text-[11px] font-bold uppercase tracking-widest py-3 h-auto"
              >
                <a href={`mailto:${companyInfo.email}?subject=${encodeURIComponent("Pedido de Orçamento")}`}>
                  {t("nav.requestQuote")}
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>

      {/* Tape stripe divider */}
      <div className="h-1.5 tape-stripes" />
    </header>
  );
};

export default Header;
