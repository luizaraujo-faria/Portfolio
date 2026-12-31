import { TimelineCard } from "../../components/ui/TimelineCard";
import { trajetoria } from "../../data/trajetoria";

export const MinhaTrajetoria = () => {

    return (
        <div className="w-auto h-fit -mx-8 lg:-mx-12 flex flex-col items-center gap-20 p-8 lg:p-12 pt-20 pb-20 lg:pt-40 lg:pb-50 bg-neutral-light-2 dark:bg-neutral-dark-2">
            
            <article className="flex flex-col items-center">
                <h2>Minha trajetória</h2>
                <p className="subtitle">COMO <span>DESENVOLVEDOR</span></p>
            </article>

            <div className="w-full h-fit relative">

                {/* Linha vertical */}
                <div className="absolute h-full lg:h-[110%] top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-0.5 bg-tertiary dark:bg-secondary"/>

                {/* Experiências */}
                <div className="flex flex-col gap-20 lg:gap-15">

                    {trajetoria.map((item, index) => {

                        const isRight = index % 2 === 0;

                        return (
                            <div key={item.id} className="relative grid items-center grid-cols-[2rem_1fr] md:grid-cols-[1fr_3rem_1fr]">

                                {/* Marcador circular */}
                                <div className="col-start-1 md:col-start-2 row-start-1 flex justify-center z-10">
                                    
                                    <div className="size-8 rounded-full border-2 border-tertiary dark:border-secondary bg-neutral-light-2 dark:bg-neutral-dark-2 flex items-center justify-center">
                                        
                                        <div className="size-4 rounded-full bg-secondary dark:bg-primary"/>
                                    </div>
                                </div>

                                {/* Card da experiência */}
                                <div className={`col-start-2 row-start-1
                                        ${isRight
                                            ? "md:col-start-3"
                                            : "md:col-start-1"
                                        }
                                    `}>
                                    <TimelineCard
                                        item={item}
                                        side={isRight ? "right" : "left"}
                                    />
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </div>
    );
};