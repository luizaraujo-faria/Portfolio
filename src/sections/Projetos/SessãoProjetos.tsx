export const Projetos = () => {

    return (
        <section className="w-full h-fit flex flex-col">

            <div className="w-auto h-100  lg:-mx-12 lg:-mt-12 p-12 gap-10 flex flex-col bg-tertiary dark:bg-primary">

                <article>
                    <p className="subtitle text-neutral-light dark:text-neutral-dark">DO <span>CONHECIMENTO</span> À <span>PRÁTICA</span></p>
                    <h2 className="text-primary dark:text-tertiary">Meus projetos</h2>
                </article>

                <article className="w-4/6 text-xl font-bold border-l-6 pl-8 pt-2 pb-2 border-l-primary dark:border-l-tertiary">
                    <p className="text-neutral-light dark:text-neutral-dark">Ao longo da minha trajetória como desenvolvedor, venho transformando conhecimentos e ideias em projetos que representam meu aprendizado e minha evolução profissional.</p>
                    <br />
                    <p className="text-neutral-light dark:text-neutral-dark">Aqui, apresento alguns dos projetos que desenvolvi individualmente e em equipe, explorando diferentes tecnologias, enfrentando desafios e construindo soluções para diferentes necessidades.</p>
                </article>
            </div>

            <div className="w-auto h-screen -mx-12 -mb-12 bg-linear-[to_bottom,#35E68E_0%,#7EE3A9_30%,#A2E1B7_50%,#B5E0BE_78%,#C7DFC5_100%]">

            </div>

        </section>
    );
};