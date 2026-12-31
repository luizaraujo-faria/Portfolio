import type { Projeto } from "../../data/projetos";

interface CardProjetoProps {
    projeto: Projeto;
}

export const CardProjeto = ({ projeto }: CardProjetoProps) => {

    return (
        <article className="w-full h-full bg-neutral-light dark:bg-neutral-dark p-5 flex flex-col gap-4">

            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3">

                <img
                    src={projeto.imagem}
                    alt={projeto.titulo}
                    className="w-full aspect-video object-cover bg-secondary"/>

                <div className="flex flex-col justify-between gap-4">

                    <div className="flex flex-wrap content-start gap-1 border-t-6 border-primary pt-4">

                        {projeto.tecnologias.map(tecnologia => (
                            <span
                                key={tecnologia}
                                className="bg-tertiary dark:bg-secondary text-neutral-light dark:text-neutral-dark rounded-full px-4 py-0.5 text-sm font-semibold"
                            >
                                {tecnologia}
                            </span>
                        ))}

                    </div>

                    <a
                        href={projeto.link || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-tertiary dark:bg-secondary text-neutral-light dark:text-neutral-dark text-center py-2 cursor-pointer font-semibold transition-all duration-300">

                        VER PROJETO
                    </a>

                </div>

            </div>

            <h4 className="text-2xl font-afacad font-bold text-neutral-dark dark:text-neutral-light">
                {projeto.titulo}
            </h4>

            <div className="flex-1 border-l-6 border-primary pl-4 py-2">

                <p className="text-neutral-dark dark:text-neutral-light text-base lg:text-lg font-normal">
                    {projeto.descricao}
                </p>

            </div>
        </article>
    );
};