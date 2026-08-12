import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serviços | Teste Petrobras",
};

const servicos = [
  {
    nome: "Exploração & Produção",
    descricao:
      "Prospecção e extração de petróleo e gás natural em águas profundas.",
  },
  {
    nome: "Refino",
    descricao:
      "Transformação do petróleo bruto em derivados como gasolina, diesel e óleo combustível.",
  },
  {
    nome: "Logística",
    descricao:
      "Transporte e armazenamento de produtos por meio de dutos, navios e terminais.",
  },
  {
    nome: "Energias Renováveis",
    descricao:
      "Investimento em fontes alternativas como eólica, solar e biocombustíveis.",
  },
];

export default function ServicosPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Serviços</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Áreas de atuação simuladas para este projeto de exemplo.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {servicos.map((servico) => (
          <div
            key={servico.nome}
            className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <h2 className="font-semibold text-emerald-700 dark:text-emerald-400">
              {servico.nome}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {servico.descricao}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
