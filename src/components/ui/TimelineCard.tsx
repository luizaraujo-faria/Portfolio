import type { Trajetoria } from "../../types/Trajetoria";

interface TimelineCardProps {
    item: Trajetoria;
    side: "left" | "right";
}

export const TimelineCard = ({ item, side }: TimelineCardProps) => {

    return (
        <article className={`w-full h-fit flex flex-col gap-4 p-4 shadow-secondary bg-neutral-light dark:bg-neutral-dark
                ${side === "left"
                    ? "shadow-[4px_4px_0] lg:shadow-[-4px_4px_0] lg:items-end"
                    : "shadow-[4px_4px_0]"
                }`}>

            <span className={`w-fit inline-block px-2 py-0.5 text-lg font-medium ${item.status === "Concluído" ? "bg-primary text-tertiary" : "bg-tertiary text-secondary"}`}>
                {item.status}
            </span>

            <div className={`flex flex-col gap-1 ${side === "left" ? "lg:text-right" : ""}`}>
                <h3 className="text-xl lg:text-2xl font-semibold font-afacad">
                    {item.title}
                </h3>

                <p className="text-lg lg:text-xl font-normal leading-relaxed">
                    {item.description}
                </p>
            </div>
        </article>
    );
};