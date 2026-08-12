export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "exploracao-em-aguas-profundas",
    title: "Exploração em águas profundas",
    excerpt:
      "Como a tecnologia de perfuração avançou para viabilizar poços em águas ultraprofundas.",
    content:
      "A exploração em águas profundas exige equipamentos de última geração, capazes de operar a milhares de metros de profundidade, combinando engenharia de ponta com rígidos protocolos de segurança.",
  },
  {
    slug: "futuro-das-energias-renovaveis",
    title: "O futuro das energias renováveis",
    excerpt:
      "Investimentos em energia eólica, solar e biocombustíveis ganham espaço na matriz energética.",
    content:
      "A transição energética global impulsiona investimentos em fontes renováveis, com destaque para parques eólicos offshore e projetos de hidrogênio verde.",
  },
  {
    slug: "eficiencia-no-refino",
    title: "Eficiência no processo de refino",
    excerpt:
      "Novas técnicas reduzem o consumo energético e aumentam o rendimento das refinarias.",
    content:
      "Refinarias modernas utilizam automação e monitoramento em tempo real para otimizar o rendimento de derivados, reduzindo desperdícios e emissões.",
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
