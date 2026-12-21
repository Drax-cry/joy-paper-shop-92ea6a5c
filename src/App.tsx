import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from "./components/ScrollToTop";
import { current } from "./i18n";
import { categoryId, pathFor, SLUGS } from "./seo/routes";

const Index = lazy(() => import("./pages/Index"));
const Produtos = lazy(() => import("./pages/Produtos"));
const Categoria = lazy(() => import("./pages/Categoria"));
const Produto = lazy(() => import("./pages/Produto"));
const QuemSomos = lazy(() => import("./pages/QuemSomos"));
const Contato = lazy(() => import("./pages/Contato"));
const Catalogos = lazy(() => import("./pages/Catalogos"));
const Distribuidores = lazy(() => import("./pages/Distribuidores"));
const Cidade = lazy(() => import("./pages/Cidade"));
const NotFound = lazy(() => import("./pages/NotFound"));

const { lang, prefix } = current;
const slugs = SLUGS[lang];
const old = SLUGS.pt; // endereços antigos do site

const OldCategory = () => {
  const { slug = "" } = useParams();
  return <Navigate to={pathFor(lang, "category", categoryId("pt", slug) ?? slug)} replace />;
};
const OldProduct = () => {
  const { id = "" } = useParams();
  return <Navigate to={pathFor(lang, "product", id)} replace />;
};

const App = () => (
  <>
    <Toaster />
    <BrowserRouter basename={prefix || undefined}>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path={`/${slugs.products}`} element={<Produtos />} />
          <Route path={`/${slugs.products}/:slug`} element={<Categoria />} />
          {/* "d7" era uma segunda fotografia do disco d6 */}
          <Route path={`/${slugs.product}/d7`} element={<Navigate to={pathFor(lang, "product", "d6")} replace />} />
          <Route path={`/${slugs.product}/:id`} element={<Produto />} />
          <Route path={`/${slugs.about}`} element={<QuemSomos />} />
          <Route path={`/${slugs.contact}`} element={<Contato />} />
          <Route path={`/${slugs.catalogs}`} element={<Catalogos />} />
          <Route path={`/${slugs.distributors}`} element={<Distribuidores />} />
          <Route path={`/${slugs.city}/:city`} element={<Cidade />} />

          {old.products !== slugs.products && <Route path={`/${old.products}`} element={<Navigate to={`/${slugs.products}`} replace />} />}
          {old.products !== slugs.products && <Route path={`/${old.products}/:slug`} element={<OldCategory />} />}
          {old.product !== slugs.product && <Route path={`/${old.product}/:id`} element={<OldProduct />} />}
          {old.about !== slugs.about && <Route path={`/${old.about}`} element={<Navigate to={`/${slugs.about}`} replace />} />}
          {old.contact !== slugs.contact && <Route path={`/${old.contact}`} element={<Navigate to={`/${slugs.contact}`} replace />} />}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </>
);

export default App;
