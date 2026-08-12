import type { Metadata } from "next";
import ContatoForm from "./ContatoForm";

export const metadata: Metadata = {
  title: "Contato | Teste Petrobras",
};

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Contato</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Formulário de exemplo — não envia dados para nenhum servidor.
      </p>
      <ContatoForm />
    </div>
  );
}
