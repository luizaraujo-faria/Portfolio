import Discoffee from "../assets/images/discoffee.png";
import Confidell from "../assets/images/confidell.png";
import Portfolio from "../assets/images/portfolio.png";
import ServiFacil from "../assets/images/servifacil.png";
import WorldSpeed from "../assets/images/worldspeed.png";
import BelleCouture from "../assets/images/bellecouture.png";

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
        descricao: "E-commerce desenvolvido para uma cafeteria, com personalização de produtos, gerenciamento de pedidos, autenticação de usuários, pagamentos simulados e painel administrativo.",
        imagem: Discoffee || "",
        tecnologias: ["C#", "ASP.NET Core MVC", "MySQL", "HTML", "CSS", "JavaScript"],
        link: "https://github.com/Confidell/Discoffee"
    },
    {
        id: 2,
        titulo: "CONFIDELL",
        descricao: "Site institucional de uma empresa fictícia de tecnologia e desenvolvimento de jogos, criado como parte do Trabalho de Conclusão de Curso.",
        imagem: Confidell || "",
        tecnologias: ["HTML", "CSS", "JavaScript", "Figma"],
        link: "https://confidell.github.io/Confidell/"
    },
    {
        id: 3,
        titulo: "IMREA Nutrição",
        descricao: "Aplicativo mobile desenvolvido durante a iniciação científica no IMREA Rede Lucy Montoro, voltado à gestão do fluxo do refeitório, com comunicação Bluetooth, cadastro de colaboradores e dashboards.",
        imagem: "",
        tecnologias: ["React Native", "TypeScript", "Expo", "BLE", "ESP32", "Node.js", "Express", "Google Sheets API"],
        link: "https://github.com/luizaraujo-faria/App-BLE"
    },
    {
        id: 4,
        titulo: "ShaoBank API",
        descricao: "API bancária experimental desenvolvida para aprofundamento em arquitetura modular, autenticação, persistência de dados, testes unitários e conteinerização de aplicações.",
        imagem: "",
        tecnologias: ["Node.js", "TypeScript", "NestJS", "MySQL", "Prisma", "Docker", "JWT", "Jest"],
        link: "https://github.com/luizaraujo-faria/Shao_Bank"
    },
    {
        id: 5,
        titulo: "Portfólio AraujoDev",
        descricao: "Portfólio profissional desenvolvido para apresentação de projetos, experiências e competências, com design responsivo, gerenciamento de temas e otimização para mecanismos de busca.",
        imagem: Portfolio || "",
        tecnologias: ["React", "TypeScript", "Tailwind CSS", "Vite", "Figma"],
        link: "https://luizaraujo.dev.br/"
    },
    {
        id: 6,
        titulo: "ServiFácil",
        descricao: "Plataforma de serviços desenvolvida em equipe, com integração entre front-end, back-end e banco de dados, aplicando práticas de desenvolvimento colaborativo e organização de código.",
        imagem: ServiFacil || "",
        tecnologias: ["React", "JavaScript", "Java", "CSS", "Vite", "Git"],
        link: "https://github.com/luizaraujo-faria/ServiFacil-FrontEnd"
    },
    {
        id: 7,
        titulo: "Sakura Sushi",
        descricao: "Aplicação web acadêmica desenvolvida para um restaurante japonês, com apresentação de cardápio, cadastro, autenticação e gerenciamento de informações de clientes.",
        imagem: "",
        tecnologias: ["C#", "ASP.NET Core MVC", "MySQL", "HTML", "CSS", "JavaScript"],
        link: "https://github.com/luizaraujo-faria/Sakura_Sushi"
    },
    {
        id: 8,
        titulo: "World Speed",
        descricao: "Projeto de reformulação do site do Autódromo de Interlagos, desenvolvido para aplicação de conceitos de estruturação de interfaces e desenvolvimento front-end.",
        imagem: WorldSpeed || "",
        tecnologias: ["HTML", "CSS"],
        link: "https://github.com/luizaraujo-faria/World-Speed"
    },
    {
        id: 9,
        titulo: "Belle Couture",
        descricao: "Projeto web voltado ao segmento de moda, desenvolvido para aplicação de conceitos de design de interfaces, estruturação de páginas e estilização de componentes visuais.",
        imagem: BelleCouture || "",
        tecnologias: ["HTML", "CSS"],
        link: "https://github.com/luizaraujo-faria/Belle-Couture"
    },
    {
        id: 10,
        titulo: "User Management API",
        descricao: "API REST para cadastro e gerenciamento de usuários, desenvolvida para aplicação de conceitos de desenvolvimento back-end, gerenciamento de dados e comunicação HTTP.",
        imagem: "",
        tecnologias: ["Node.js", "JavaScript", "REST API"],
        link: "https://github.com/luizaraujo-faria/UserManagment-API"
    },
    {
        id: 11,
        titulo: "Sistema de Refeitório BG",
        descricao: "Sistema de controle de acesso ao refeitório escolar, integrando dispositivos embarcados, leitura de identificações, API REST e banco de dados para automatização dos registros.",
        imagem: "",
        tecnologias: ["ESP32", "C++", "C#", "ASP.NET Core", "MySQL"],
        link: "https://github.com/luizaraujo-faria/Sistema_Refeitorio_BG"
    },
    {
        id: 12,
        titulo: "Central de Monitoramento Ambiental",
        descricao: "Sistema embarcado de monitoramento ambiental, integrando microcontroladores, sensores de temperatura, umidade, chuva e gases, display OLED e identificação por RFID.",
        imagem: "",
        tecnologias: ["C++", "Arduino Nano", "ESP32", "RFID", "UART", "IoT"],
        link: "https://github.com/luizaraujo-faria/Projeto_Central_Ambiental"
    },
    {
        id: 13,
        titulo: "Comunicação WebSocket IoT",
        descricao: "Projeto experimental de comunicação em tempo real entre um servidor e dispositivos embarcados, utilizando o protocolo WebSocket para troca de informações e controle remoto.",
        imagem: "",
        tecnologias: ["ESP32", "C++", "Node.js", "TypeScript", "WebSocket"],
        link: "https://github.com/luizaraujo-faria/Comunicacao_WebSocket_IoT"
    },
    {
        id: 14,
        titulo: "Sistema Radar",
        descricao: "Protótipo de radar ultrassônico capaz de realizar varreduras angulares e detectar objetos por meio da integração entre sensores de distância e servomotores.",
        imagem: "",
        tecnologias: ["C++", "Arduino", "HC-SR04", "Servo Motor"],
        link: "https://github.com/luizaraujo-faria/Sistema_Radar"
    },
    {
        id: 15,
        titulo: "Sistema de Varal Automático",
        descricao: "Protótipo de automação residencial voltado ao recolhimento automático de um varal a partir da detecção de chuva, integrando sensores e atuadores.",
        imagem: "",
        tecnologias: ["C++", "Arduino Nano", "Sensores", "Automação"],
        link: "https://github.com/luizaraujo-faria/Sistema_VaralAutomatico"
    }
];
