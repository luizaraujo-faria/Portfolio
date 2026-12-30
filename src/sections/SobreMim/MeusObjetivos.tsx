import { Card } from "../../components/ui/Card";

interface Objetivo {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const MeusObjetivos = () => {

    const objetivos: Objetivo[] = [
        {
            title: "Aprendizado contínuo",
            description: "Ampliar constantemente meus conhecimentos e explorar novas tecnologias.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z" />
                    </svg>
        },
        {
            title: "Conexões",
            description: "Conhecer pessoas, compartilhar experiências e aproveitar oportunidades.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z" clipRule="evenodd" />
                        <path d="M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z" />
                    </svg>
        },
        {
            title: "Desenvolvimento",
            description: "Participar de projetos que me desafiem a encontrar e desenvolver novas soluções.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                    </svg>
        }
    ]

    return (

        <div className="w-full flex flex-col items-center gap-25">

            <article className="flex flex-col items-center">
                <h2>Meus objetivos</h2>
                <p className="subtitle">PARA <span>EVOLUIR</span> COMO <span>PROFISSIONAL</span></p>
            </article>

            <div className="w-full flex flex-col lg:flex-row gap-5">

                {objetivos.map((objetivo, index) => (
                    <Card
                        key={index}
                        title={objetivo.title}
                        description={objetivo.description}
                        icon={objetivo.icon}
                        className="h-65 w-full lg:h-55"
                    />
                ))}                
            </div>
        </div>
    );
}