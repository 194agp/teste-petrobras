import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre | Teste Petrobras",
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Sobre o projeto</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Este é um projeto de estudo criado com{" "}
        <a
          href="https://nextjs.org"
          className="font-medium text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
        >
          Next.js
        </a>{" "}
        para praticar a criação de páginas diversas usando o App Router,
        componentes reutilizáveis e rotas dinâmicas.
      </p>
      <div className="mt-8 space-y-4 text-zinc-700 dark:text-zinc-300">
        <p>
          O nome &quot;Petrobras&quot; é usado apenas como tema de exemplo para
          simular um site institucional, sem qualquer vínculo oficial com a
          empresa real.
        </p>
        <p>
          Tecnologias utilizadas: Next.js (App Router), TypeScript, Tailwind
          CSS e ESLint.
        </p>
      </div>
    </div>
  );
}
