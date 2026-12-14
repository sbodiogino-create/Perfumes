import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
      <p className="font-display text-7xl font-bold text-lime">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">
        No encontramos esta página
      </h1>
      <p className="mt-3 text-bone-dim">
        El link puede estar roto o el perfume que buscabas ya no está en
        catálogo. Pero tranquilo, tenemos muchos más esperándote.
      </p>
      <Link
        href="/tienda"
        className="mt-8 rounded-full bg-lime px-6 py-3 font-display text-sm font-bold text-ink-dark transition hover:bg-violet-soft"
      >
        Ir a la tienda →
      </Link>
    </div>
  );
}
