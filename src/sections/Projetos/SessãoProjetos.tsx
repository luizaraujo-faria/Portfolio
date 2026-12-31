import { CarrosselProjetos } from "./CarrosselProjetos";

export const Projetos = () => {

    return (
        <section id="projetos" className="w-full h-fit flex flex-col">

            <div className="w-auto h-150 lg:h-100 -mx-8 -mt-8 lg:-mx-12 lg:-mt-12 p-8 lg:p-12 gap-10 flex flex-col justify-center bg-tertiary dark:bg-primary">

                <article>
                    <p className="subtitle text-neutral-light dark:text-neutral-dark">DO <span>CONHECIMENTO</span> À <span>PRÁTICA</span></p>
                    <h2 className="text-primary dark:text-tertiary">Meus projetos</h2>
                </article>

                <article className="w-full lg:w-4/6 text-lg lg:text-xl font-bold border-l-6 pl-8 pt-2 pb-2 border-l-primary dark:border-l-tertiary">
                    <p className="text-neutral-light dark:text-neutral-dark">Ao longo da minha trajetória como desenvolvedor, venho transformando conhecimentos e ideias em projetos que representam meu aprendizado e minha evolução profissional.</p>
                    <br />
                    <p className="text-neutral-light dark:text-neutral-dark">Aqui, apresento alguns dos projetos que desenvolvi individualmente e em equipe, explorando diferentes tecnologias, enfrentando desafios e construindo soluções para diferentes necessidades.</p>
                </article>
            </div>

            <div className="w-auto h-[115vh] lg:h-screen relative flex items-center justify-center -mx-8 -mb-8 lg:-mx-12 lg:-mb-12 bg-linear-[to_bottom,#35E68E_0%,#7EE3A9_30%,#A2E1B7_50%,#B5E0BE_78%,#C7DFC5_100%]">

                <CarrosselProjetos />
            </div>

        </section>
    );
};