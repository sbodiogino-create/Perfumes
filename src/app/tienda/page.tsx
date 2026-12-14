import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  categories,
  getBrandsByCategory,
  products,
  usageTagOptions,
  type Category,
  type UsageTag,
} from "@/lib/products";

export const metadata = {
  title: "Tienda — PULSO Perfumes",
};

const PAGE_SIZE = 24;

type SearchParams = Promise<{
  cat?: string;
  uso?: string;
  tag?: string;
  brand?: string;
  page?: string;
  q?: string;
}>;

function buildHref(params: {
  cat?: string;
  uso?: string;
  tag?: string;
  brand?: string;
  page?: number;
}) {
  const query = new URLSearchParams();
  if (params.cat) query.set("cat", params.cat);
  if (params.uso) query.set("uso", params.uso);
  if (params.tag) query.set("tag", params.tag);
  if (params.brand) query.set("brand", params.brand);
  if (params.page && params.page > 1) query.set("page", String(params.page));
  const qs = query.toString();
  return qs ? `/tienda?${qs}` : "/tienda";
}

function normalizeSearch(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export default async function TiendaPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const category: Category = categories.includes(params.cat as Category)
    ? (params.cat as Category)
    : "Árabes";
  const uso = usageTagOptions.includes(params.uso as UsageTag) ? (params.uso as UsageTag) : undefined;
  const { tag, brand } = params;
  const page = Math.max(1, Number(params.page) || 1);
  const q = (params.q ?? "").trim();

  const searchResults = q
    ? products.filter((p) => {
        const haystack = normalizeSearch(`${p.brand} ${p.name}`);
        return haystack.includes(normalizeSearch(q));
      })
    : [];

  const brandsInCategory = getBrandsByCategory(category);
  const VISIBLE_BRANDS = 6;
  const visibleBrands = brandsInCategory.slice(0, VISIBLE_BRANDS);
  const extraBrands = brandsInCategory.slice(VISIBLE_BRANDS);
  const filtered = products.filter(
    (p) =>
      p.category === category &&
      (!uso || p.usageTags.includes(uso)) &&
      (!tag || p.tag === tag) &&
      (!brand || p.brand === brand)
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const tags = ["Viral", "Tendencia"] as const;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold">Tienda</h1>
        <p className="mt-2 text-bone-dim">
          Perfumes árabes, de diseñador y de nicho a los mejores precios.
        </p>
      </div>

      <form action="/tienda" method="get" className="mb-8">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre o marca…"
          className="w-full rounded-full border border-line bg-card px-5 py-3 text-sm outline-none transition focus:border-lime sm:max-w-md"
        />
      </form>

      {q ? (
        <>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs text-muted">
              {searchResults.length} resultado{searchResults.length === 1 ? "" : "s"} para &ldquo;{q}&rdquo;
            </p>
            <a href="/tienda" className="text-xs font-medium text-violet-soft hover:underline">
              Volver a la tienda →
            </a>
          </div>
          {searchResults.length === 0 ? (
            <p className="text-muted">No encontramos nada con ese nombre.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {searchResults.slice(0, 48).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          {/* NIVEL 1: categoría */}
      <div className="mb-6 flex gap-2 border-b border-line">
        {categories.map((c) => (
          <a
            key={c}
            href={buildHref({ cat: c })}
            className={`-mb-px border-b-2 px-4 py-3 font-display text-sm font-bold transition ${
              category === c
                ? "border-lime text-lime"
                : "border-transparent text-bone-dim hover:text-bone"
            }`}
          >
            {c}
          </a>
        ))}
      </div>

      {brandsInCategory.length === 0 ? (
        <div className="rounded-2xl border border-line bg-card p-10 text-center">
          <p className="font-display text-xl font-bold">
            Todavía no sumamos perfumes en esta categoría
          </p>
          <p className="mx-auto mt-3 max-w-md text-bone-dim">
            El catálogo se sigue ampliando. Mientras tanto, mirá lo que ya
            tenemos disponible en Árabes.
          </p>
          <Link
            href="/tienda?cat=Árabes"
            className="mt-6 inline-block rounded-full bg-lime px-6 py-3 font-display text-sm font-bold text-ink-dark transition hover:bg-violet-soft"
          >
            Ver Árabes →
          </Link>
        </div>
      ) : (
        <>
          {/* NIVEL 2: uso recomendado */}
          <div className="mb-4 flex flex-wrap gap-2">
            <a
              href={buildHref({ cat: category, tag, brand })}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                !uso ? "border-lime text-lime" : "border-line text-bone-dim hover:border-lime hover:text-lime"
              }`}
            >
              Cualquier uso
            </a>
            {usageTagOptions.map((u) => (
              <a
                key={u}
                href={buildHref({ cat: category, uso: u, tag, brand })}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  uso === u ? "border-lime text-lime" : "border-line text-bone-dim hover:border-lime hover:text-lime"
                }`}
              >
                {u}
              </a>
            ))}
          </div>

          {/* NIVEL 3: marca + destacados, dentro de la categoría/uso elegidos */}
          <div className="mb-4 flex flex-wrap items-start gap-2">
            <a
              href={buildHref({ cat: category, uso, tag })}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                !brand
                  ? "border-violet-soft text-violet-soft"
                  : "border-line text-muted hover:border-violet-soft hover:text-violet-soft"
              }`}
            >
              Todas las marcas
            </a>
            {visibleBrands.map((b) => (
              <a
                key={b}
                href={buildHref({ cat: category, uso, tag, brand: b })}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  brand === b
                    ? "border-violet-soft text-violet-soft"
                    : "border-line text-muted hover:border-violet-soft hover:text-violet-soft"
                }`}
              >
                {b}
              </a>
            ))}
            {extraBrands.length > 0 && (
              <details open={brand ? extraBrands.includes(brand) : undefined} className="inline-block">
                <summary className="cursor-pointer list-none rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted transition hover:border-violet-soft hover:text-violet-soft">
                  + {extraBrands.length} marcas más
                </summary>
                <div className="mt-2 flex flex-wrap gap-2">
                  {extraBrands.map((b) => (
                    <a
                      key={b}
                      href={buildHref({ cat: category, uso, tag, brand: b })}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        brand === b
                          ? "border-violet-soft text-violet-soft"
                          : "border-line text-muted hover:border-violet-soft hover:text-violet-soft"
                      }`}
                    >
                      {b}
                    </a>
                  ))}
                </div>
              </details>
            )}
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            <a
              href={buildHref({ cat: category, uso, brand })}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                !tag ? "border-line text-muted" : "border-line text-muted hover:border-lime hover:text-lime"
              }`}
            >
              Todos
            </a>
            {tags.map((t) => (
              <a
                key={t}
                href={buildHref({ cat: category, uso, tag: t, brand })}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  tag === t ? "border-lime text-lime" : "border-line text-muted hover:border-lime hover:text-lime"
                }`}
              >
                {t === "Viral" ? "🔥 Destacados" : "📈 Tendencia"}
              </a>
            ))}
          </div>

          <p className="mb-4 text-xs text-muted">
            {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
          </p>

          {filtered.length === 0 ? (
            <p className="text-muted">No hay productos con ese filtro por ahora.</p>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {pageItems.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={buildHref({ cat: category, uso, tag, brand, page: p })}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium transition ${
                        p === page
                          ? "border-lime text-lime"
                          : "border-line text-bone-dim hover:border-lime hover:text-lime"
                      }`}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
        </>
      )}
    </div>
  );
}
