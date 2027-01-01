import { Flag } from "../../components/ui/Flag";
import type { Projeto } from "../../data/projetos";
import SemImagem from '../../assets/images/Sem_imagem.png';

interface CardProjetoProps {
    projeto: Projeto;
}

export const CardProjeto = ({ projeto }: CardProjetoProps) => {

    return (
        <article className="w-full h-full bg-neutral-light dark:bg-neutral-dark p-5 flex flex-col gap-4">

            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3">

                <img
                    src={projeto.imagem || SemImagem}
                    alt={projeto.titulo}
                    loading="lazy"
                    className="w-full aspect-video object-cover bg-secondary"/>

                <div className="flex flex-col justify-between gap-4">

                    <div className="flex flex-wrap content-start gap-1 border-t-6 border-primary pt-4">
                        {projeto.tecnologias.map(tecnologia => (
                            <Flag 
                                key={tecnologia} 
                                content={tecnologia} 
                                className=" px-4 py-0.5 text-sm"
                            />
                        ))}
                    </div>

                    <a
                        href={projeto.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-tertiary dark:bg-secondary text-neutral-light dark:text-neutral-dark text-center py-2 cursor-pointer font-semibold transition-all duration-300">

                        VER PROJETO
                    </a>

                </div>

            </div>

            <h3 className="text-2xl font-afacad font-bold text-neutral-dark dark:text-neutral-light">
                {projeto.titulo}
            </h3>

            <div className="h-fit border-l-6 border-primary pl-4 py-2">

                <p className="text-neutral-dark dark:text-neutral-light text-base lg:text-lg font-normal">
                    {projeto.descricao}
                </p>

            </div>
        </article>
    );
};