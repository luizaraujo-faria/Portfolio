interface CardProps {
    title: string;
    description?: string;
    className?: string;
    icon: React.ReactNode;
    children?: React.ReactNode;
}

export const Card = ({ title, description, icon, className, children }: CardProps) => {

    return (
        <div className={`flex flex-col gap-10 p-5 shadow-secondary shadow-[6px_6px_0] bg-neutral-light-2 dark:bg-neutral-dark-2 ${className}`}>
            <div className="size-9 bg-secondary flex items-center justify-center text-tertiary">
                {icon}
            </div>

            <article className="flex flex-col gap-3">
                <h3 className="text-2xl ml-2 font-afacad font-semibold text-neutral-dark dark:text-neutral-light">{title}</h3>

                <p className="text-xl font-normal">{description}</p>
            </article>

            {children}
        </div>
    );
};