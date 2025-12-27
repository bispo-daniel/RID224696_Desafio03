export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  demo?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Interface de Administração",
    description:
      "Interface que serve como administração da interface pública da comunidade Morphereum.",
    tags: ["React", "TypeScript", "Charts"],
    demo: "https://morphereum-admin.netlify.app",
    repo: "https://github.com/bispo-daniel/morphereum-community-admin-interface",
  },
  {
    id: 2,
    title: "Interface da comunidade Morphereum",
    description:
      "Comunidade com Links úteis, raids, chatbot, whitepaper, métricas da comunidade e página de artes e memes.",
    tags: ["React", "CSS", "Responsivo"],
    demo: "https://morphereum.netlify.app",
    repo: "https://github.com/bispo-daniel/morphereum-community-interface",
  },
  {
    id: 3,
    title: "Por Todas Nós - Feminicídio no Brasil",
    description:
      "Projeto informativo e interativo sobre feminicídio no Brasil, apresentando dados, leis e recursos de apoio.",
    tags: ["React", "Vite", "Hooks"],
    repo: "https://github.com/bispo-daniel/feminicide",
  },
];
