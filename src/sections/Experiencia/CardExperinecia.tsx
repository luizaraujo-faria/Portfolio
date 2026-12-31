interface CardExperienciaProps {
    status: string;
    titulo: string;
    duracao: string;
    ocupacao: string;
}

export const CardExperiencia = ({status, titulo, duracao, ocupacao}: CardExperienciaProps) => {

    return (
        <div className="w-full h-60 lg:h-40 p-5 flex flex-col justify-between gap-3 bg-tertiary dark:bg-secondary">
            
            <p className="text-base lg:text-xl text-neutral-light dark:text-neutral-dark font-semibold flex items-center gap-2">
                {status.trim() === "Concluído" ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-secondary dark:text-primary dark:bg-tertiary rounded-full">
                        <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-secondary dark:text-primary dark:bg-tertiary rounded-full">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
                    </svg>
                )}

                {status} - <span className="dark:text-primary dark:bg-tertiary px-0.5 lg:dark:px-2">{duracao}</span>
            </p>

            <h3 className="text-3xl font-afacad font-bold text-primary dark:text-tertiary">{titulo}</h3>

            <p className="text-xl text-neutral-light dark:text-neutral-dark font-semibold flex items-center gap-2">{ocupacao}</p>
        </div>
    );
};