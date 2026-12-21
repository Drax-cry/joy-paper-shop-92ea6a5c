// No build: gera HTML com o <head> certo por idioma e página, os sitemaps e o .htaccess
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { allPages, getMeta } from "./src/seo/meta";
import { CATEGORY_SLUGS, LANGS, Lang, SITE, SLUGS, pathFor, urlFor } from "./src/seo/routes";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const headFor = (html: string, lang: Lang, meta: ReturnType<typeof getMeta>) => {
  const set = (source: string, attr: string, key: string, value: string) =>
    source.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), (_, a, b) => a + esc(value) + b);
  let out = html
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`);
  out = set(out, "name", "description", meta.description);
  out = set(out, "property", "og:title", meta.title);
  out = set(out, "property", "og:description", meta.description);
  out = set(out, "property", "og:url", meta.canonical);
  out = set(out, "name", "twitter:title", meta.title);
  out = set(out, "name", "twitter:description", meta.description);
  const links = [
    `<link rel="canonical" href="${meta.canonical}" />`,
    ...meta.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
  ].join("\n  ");
  return out.replace("</head>", () => `  ${links}\n </head>`);
};

const sitemap = (langs: Lang[]) => {
  const urls = langs.flatMap((lang) =>
    allPages(lang).map(({ page, param }) => {
      const alternates = getMeta(lang, page, param)
        .alternates.map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join("");
      return `  <url><loc>${urlFor(lang, page, param)}</loc>${alternates}</url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
};

const htaccess = () => {
  const host = (tld: string) => `  RewriteCond %{HTTP_HOST} ^(www\\.)?aleceuropa\\.${tld}$ [NC]`;

  // 301 dos endereços antigos (em português) nos domínios espanhol e inglês
  const redirects = ([["es", "es"], ["en", "com"]] as const).flatMap(([lang, tld]) => {
    const old = SLUGS.pt;
    const now = SLUGS[lang];
    const rules: [string, string][] = [
      [`${old.about}/?`, pathFor(lang, "about")],
      [`${old.contact}/?`, pathFor(lang, "contact")],
      ...Object.keys(CATEGORY_SLUGS).map((id): [string, string] => [`${old.products}/${id}/?`, pathFor(lang, "category", id)]),
      [`${old.products}/?`, pathFor(lang, "products")],
      [`${old.product}/([^/]+)/?`, `/${now.product}/$1`],
    ];
    return rules.flatMap(([from, to]) => [host(tld), `  RewriteRule ^${from}$ ${to} [R=301,L]`]);
  });

  const pages = ([["pt", "pt", ""], ["es", "es", ""], ["fr", "com", "fr"], ["en", "com", ""]] as const).flatMap(
    ([lang, tld, prefix]) => [
      host(tld),
      `  RewriteRule ^${prefix ? `${prefix}/?` : ""}$ /_seo/${lang}/index.html [L]`,
      host(tld),
      `  RewriteCond %{DOCUMENT_ROOT}/_seo/${lang}/$1.html -f`,
      `  RewriteRule ^${prefix ? `${prefix}/` : ""}(.+?)/?$ /_seo/${lang}/$1.html [L]`,
    ],
  );

  return [
    "# Gerado no build por seo-plugin.ts",
    "<IfModule mod_rewrite.c>",
    "  RewriteEngine On",
    "  RewriteBase /",
    "",
    "  # Ficheiros que existem são servidos tal como estão",
    "  RewriteCond %{REQUEST_FILENAME} -f",
    "  RewriteRule ^ - [L]",
    "",
    ...redirects,
    "",
    "  # HTML com título e idioma certos por domínio",
    ...pages,
    "",
    "  RewriteCond %{REQUEST_FILENAME} -d",
    "  RewriteRule ^ - [L]",
    "",
    "  # Restantes endereços vão para a aplicação",
    "  RewriteRule ^ index.html [L]",
    "</IfModule>",
    "",
    "<IfModule mod_mime.c>",
    "  AddType application/xml .xml",
    "</IfModule>",
    "",
  ].join("\n");
};

export const seoPlugin = (): Plugin => {
  let outDir = "dist";
  return {
    name: "alec-seo",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const write = (file: string, content: string) => {
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, content);
      };
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const lang of LANGS) {
        for (const { page, param } of allPages(lang)) {
          const route = pathFor(lang, page, param).slice(1) || "index";
          write(`_seo/${lang}/${route}.html`, headFor(template, lang, getMeta(lang, page, param)));
        }
      }
      write("index.html", headFor(template, "es", getMeta("es", "home")));
      write("sitemap.xml", sitemap(["es"]));
      write("sitemap-pt.xml", sitemap(["pt"]));
      write("sitemap-com.xml", sitemap(["en", "fr"]));
      write(
        "robots.txt",
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE.es}/sitemap.xml\nSitemap: ${SITE.pt}/sitemap-pt.xml\nSitemap: ${SITE.en}/sitemap-com.xml\n`,
      );
      write(".htaccess", htaccess());
    },
  };
};
