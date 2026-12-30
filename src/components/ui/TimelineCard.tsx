import type { Trajectory } from "../../data/trajetory";

interface TimelineCardProps {
    item: Trajectory;
    side: "left" | "right";
}

export const TimelineCard = ({ item, side }: TimelineCardProps) => {

    return (
        <article className={`w-full h-fit flex flex-col gap-4 p-4 shadow-secondary bg-neutral-light dark:bg-neutral-dark
                ${side === "left"
                    ? "shadow-[-4px_4px_0] items-end"
                    : "shadow-[4px_4px_0]"
                }`}>

            <span className={`w-fit inline-block px-2 py-0.5 text-sm font-medium ${item.status === "Concluído" ? "bg-primary text-tertiary" : "bg-tertiary text-secondary"}`}>
                {item.status}
            </span>

            <div className={`flex flex-col gap-1 ${side === "left" ? "text-right" : ""}`}>
                <h3 className="text-2xl font-semibold font-afacad">
                    {item.title}
                </h3>

                <p className="text-xl font-normal leading-relaxed">
                    {item.description}
                </p>
            </div>
        </article>
    );
};