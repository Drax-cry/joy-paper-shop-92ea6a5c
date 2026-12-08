import { useEffect } from "react";
import { current } from "@/i18n";
import { getMeta } from "@/seo/meta";
import { Page } from "@/seo/routes";

const upsert = (selector: string, create: () => HTMLElement) =>
  document.head.querySelector<HTMLElement>(selector) ?? document.head.appendChild(create());

const meta = (attr: "name" | "property", key: string, content: string) => {
  const el = upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute(attr, key);
    return m;
  });
  el.setAttribute("content", content);
};

const Seo = ({ page, param = "" }: { page: Page; param?: string }) => {
  useEffect(() => {
    const data = getMeta(current.lang, page, param);
    document.documentElement.lang = current.lang;
    document.title = data.title;
    meta("name", "description", data.description);
    meta("name", "robots", data.noindex ? "noindex" : "index, follow");
    meta("property", "og:title", data.title);
    meta("property", "og:description", data.description);
    meta("property", "og:url", data.canonical);
    meta("name", "twitter:title", data.title);
    meta("name", "twitter:description", data.description);

    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((l) => l.remove());
    const link = (attrs: Record<string, string>) => {
      const el = document.createElement("link");
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      document.head.appendChild(el);
    };
    link({ rel: "canonical", href: data.canonical });
    data.alternates.forEach((a) => link({ rel: "alternate", hreflang: a.hreflang, href: a.href }));
  }, [page, param]);

  return null;
};

export default Seo;
