export interface Trajectory {
    id: number;
    title: string;
    description: string;
    status: "Concluído" | "Em andamento";
}

export const trajectory: Trajectory[] = [
    {
        id: 1,
        title: "Etec Professor Basilides de Godoy",
        description: "Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas.",
        status: "Concluído"
    },
    {
        id: 2,
        title: "Rede Lucy Montoro (IMREA) - FMUSP",
        description: "1 ano de Iniciação Científica em Desenvolvimento Tecnológico e pesquisa junto ao setor da Bioengenharia.",
        status: "Concluído"
    },
    {
        id: 3,
        title: "Grupo EPA - Estagiário de TI",
        description: "3 meses de experiência profissional como estagiário atuando em Desenvolvimento Web e plataforma Odoo.",
        status: "Concluído"
    },
    {
        id: 4,
        title: "Grupo EPA - Jovem Aprendiz",
        description: "Contrato renovado como Jovem Aprendiz para mais 1 ano e 3 meses atuando em TI.",
        status: "Em andamento"
    }
];