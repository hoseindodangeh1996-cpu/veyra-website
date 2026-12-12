import Link from "next/link";

// Rendered inside the locale layout. Kept language-neutral (EN/HY/RU) because
// not-found does not receive route params.
export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="eyebrow mb-6">404</p>
      <h1 className="font-display text-[length:var(--text-display)] font-bold tracking-[-0.04em]">Page not found.</h1>
      <p className="mt-4 text-paper/60">Էջը չի գտնվել · Страница не найдена</p>
      <Link href="/" className="mt-10 inline-flex w-fit bg-signal px-6 py-4 text-sm font-medium text-ink hover:bg-paper">
        PIXORA — Home
      </Link>
    </section>
  );
}
