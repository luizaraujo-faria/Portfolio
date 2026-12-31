import { Conhecimentos } from "./Conhecimentos";
import { FormacaoProfissional } from "./FormacaoProfissional";

export const Experiencia = () => {

    return (
        <section id="experiencia" className="w-full h-fit flex flex-col gap-15 pb-30">

            <div className="w-full h-80 flex flex-col justify-center gap-10">
                
                <article className="w-full">
                    <p className="subtitle"><span>CONSTRUINDO</span> MINHA TRAJETÓRIA <span>PROFISSIONAL</span></p>
                    <h2>Experiência & formação</h2>
                </article>

                <article className="w-full lg:w-4/7 h-fit pl-6 py-0.5 border-l-primary border-l-4">
                    <p className="text-xl font-bold">Minha trajetória profissional é construída através da combinação entre formação acadêmica, experiências práticas e aprendizado contínuo.</p>
                </article>
            </div>

            <FormacaoProfissional />

            <Conhecimentos />
        </section>
    );
};