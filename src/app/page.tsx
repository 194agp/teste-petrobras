import Link from "next/link";

const features = [
  {
    title: "Exploração & Produção",
    description: "Páginas de exemplo sobre exploração de petróleo e gás.",
  },
  {
    title: "Refino",
    description: "Conteúdo institucional sobre refino e derivados.",
  },
  {
    title: "Energias Renováveis",
    description: "Seção dedicada a novas frentes de energia.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <section className="flex flex-col items-start gap-6">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          Projeto de teste
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Teste Petrobras
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Aplicação construída com Next.js para praticar a criação de páginas
          diversas: institucionais, listagem de conteúdo, páginas dinâmicas e
          formulário de contato.
        </p>
        <div className="flex gap-4">
          <Link
            href="/sobre"
            className="rounded-md bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Conhecer o projeto
          </Link>
          <Link
            href="/contato"
            className="rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-700 dark:text-zinc-200"
          >
            Falar conosco
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-6 sm:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <h2 className="font-semibold text-emerald-700 dark:text-emerald-400">
              {feature.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {feature.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
