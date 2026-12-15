import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-navy-deep px-6 py-24 text-center text-cream">
      <div>
        <p className="eyebrow mb-4 text-sage-light">Página não encontrada</p>
        <h1 className="font-display text-[clamp(2rem,6vw,3.5rem)] leading-tight font-medium">
          Essa página não existe, mas o grupo sim.
        </h1>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-sage px-6 font-semibold text-navy-deep transition-colors hover:bg-sage-light"
        >
          Voltar para a página do grupo
        </Link>
      </div>
    </main>
  );
}
