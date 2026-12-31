import { useState } from "react";
import { projetos } from "../../data/projetos";
import { CardProjeto } from "./CardProjeto";

export const CarrosselProjetos = () => {

    const [ativo, setAtivo] = useState(0);

    const anterior = () => {
        setAtivo(atual => Math.max(atual - 1, 0));
    };

    const proximo = () => {
        setAtivo(atual => Math.min(atual + 1, projetos.length - 1));
    };

    return (
        <div className="w-full lg:w-11/12 overflow-hidden flex flex-col items-center gap-6">

            <div className="relative w-full h-150 md:h-115 lg:h-150">

                {projetos.map((projeto, index) => {

                    const distancia = index - ativo;
                    const distanciaAbsoluta = Math.abs(distancia);
                    const isAtivo = index === ativo;

                    return (
                        <div
                            key={projeto.id}
                            inert={!isAtivo}
                            style={{
                                transform: `
                                    translate(-50%, -50%)
                                    translateX(${distancia * 20}%)
                                    scale(${Math.max(
                                        0.75,
                                        1 - distanciaAbsoluta * 0.06
                                    )})
                                `,
                                zIndex: projetos.length - distanciaAbsoluta,
                                opacity: distanciaAbsoluta > 3 ? 0 : 1
                            }}
                            className={`
                                absolute top-1/2 left-1/2
                                w-[85%] md:w-[65%] lg:w-[65%]
                                h-full
                                transition-all duration-500 ease-in-out
                                ${isAtivo
                                    ? "pointer-events-auto"
                                    : "pointer-events-none"
                                }
                            `}>

                            <CardProjeto projeto={projeto} />

                            <div className={`absolute inset-0 bg-black transition-opacity duration-500 pointer-events-none
                                    ${isAtivo
                                        ? "opacity-0"
                                        : "opacity-60 dark:opacity-90"
                                    }`}/>
                        </div>
                    );
                })}
            </div>

            <div className="w-[85%] md:w-[65%] lg:w-[60%] flex gap-5">

                <button
                    onClick={anterior}
                    disabled={ativo === 0}
                    aria-label="Projeto anterior"
                    className="bg-tertiary text-neutral-light px-5 py-1 text-2xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed not-disabled:hover:bg-secondary not-disabled:hover:text-neutral-dark">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M7.28 7.72a.75.75 0 0 1 0 1.06l-2.47 2.47H21a.75.75 0 0 1 0 1.5H4.81l2.47 2.47a.75.75 0 1 1-1.06 1.06l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
                    </svg>
                </button>

                <button
                    onClick={proximo}
                    disabled={ativo === projetos.length - 1}
                    aria-label="Próximo projeto"
                    className="bg-tertiary text-neutral-light px-5 py-1 text-2xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed not-disabled:hover:bg-secondary not-disabled:hover:text-neutral-dark">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                </button>

            </div>
        </div>
    );
};