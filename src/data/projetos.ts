export interface Projeto {
    id: number;
    titulo: string;
    descricao: string;
    imagem: string;
    tecnologias: string[];
    link: string;
}

export const projetos: Projeto[] = [
    {
        id: 1,
        titulo: "DISCOFFEE",
        descricao: "E-commerce desenvolvido para uma cafeteria, com gerenciamento de produtos, pedidos e pagamentos.",
        imagem: "/projetos/discoffee.png",
        tecnologias: ["C#", "ASP.NET Core MVC", "MySQL", "HTML", "CSS", "JavaScript"],
        link: ""
    },
    {
        id: 2,
        titulo: "CONFIDELL",
        descricao: "Site institucional de uma empresa fictícia de tecnologia e desenvolvimento de jogos.",
        imagem: "/projetos/confidell.png",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        link: ""
    },
    {
        id: 3,
        titulo: "Sistema de Refeitório",
        descricao: "Sistema de controle de acesso ao refeitório escolar utilizando IoT.",
        imagem: "/projetos/refeitorio.png",
        tecnologias: ["ESP32", "C++","C#", "ASP.NET Core", "MySQL"],
        link: ""
    },
    {
        id: 4,
        titulo: "Portfólio",
        descricao: "Portfólio pessoal para apresentação dos meus projetos e experiências profissionais.",
        imagem: "/projetos/portfolio.png",
        tecnologias: ["React", "TypeScript", "Tailwind CSS"],
        link: ""
    }
];