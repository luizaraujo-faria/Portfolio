import { useTheme } from "../../hooks/useTheme";

export const Numbers = () => {

    const {isDarkMode} = useTheme();
    
    return (
        <div 
            className={`w-full h-85 sm:h-46 ${isDarkMode ? 'bg-secondary' : 'bg-tertiary'} grid grid-cols-2 grid-rows-2 place-items-center justify-items-center sm:flex sm:items-center sm:justify-center gap-4 sm:gap-10 p-2 sm:p-6`}>

            <div className="card-number">
                <h3 className="title-number">50+</h3>
                <article className="w-full flex items-center justify-center flex-col text-center">
                    <span className="text-sm font-bold flex-nowrap sm:text-xl dark:text-neutral-dark">Projetos desenvolvidos</span>
                    <p className="text-sm font-normal flex-nowrap sm:text-lg text-primary dark:text-neutral-dark">Pessoais e profissionais.</p>
                </article>
            </div>

            <hr className={`w-0.5 h-full ${isDarkMode ? 'bg-tertiary' : 'bg-primary'} opacity-100 hidden sm:block`}/>

            <div className="card-number">
                <h3 className="title-number">03</h3>
                <article className="w-full flex items-center justify-center flex-col text-center">
                    <span className="text-sm font-bold flex-nowrap sm:text-xl dark:text-neutral-dark">Áreas de atuação</span>
                    <p className="text-sm font-normal flex-nowrap sm:text-lg text-primary dark:text-neutral-dark">Web, Mobile, IoT.</p>
                </article>
            </div>

            <hr className={`w-0.5 h-full ${isDarkMode ? 'bg-tertiary' : 'bg-primary'} opacity-100 hidden sm:block`}/>

            <div className="card-number">
                <h3 className="title-number">01+</h3>
                <article className="w-full flex items-center justify-center flex-col text-center">
                    <span className="text-sm font-bold flex-nowrap sm:text-xl dark:text-neutral-dark">Mais de 1 ano de experiência</span>
                    <p className="text-sm font-normal flex-nowrap sm:text-lg text-primary dark:text-neutral-dark">Lucy Montoro e Grupo EPA.</p>
                </article>
            </div>

            <hr className={`w-0.5 h-full ${isDarkMode ? 'bg-tertiary' : 'bg-primary'} opacity-100 hidden sm:block`}/>

            <div className="card-number">
                <h3 className="title-number">10+</h3>
                <article className="w-full flex items-center justify-center flex-col text-center">
                    <span className="text-sm font-bold flex-nowrap sm:text-xl dark:text-neutral-dark">Pessoas lideradas</span>
                    <p className="text-sm font-normal flex-nowrap sm:text-lg text-primary dark:text-neutral-dark">Liderança acadêmica em projetos.</p>
                </article>
            </div>

        </div>
    );
};