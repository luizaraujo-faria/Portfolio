interface FlagProps {
    content: string;
    className?: string;
}

export const Flag = ({content, className}: FlagProps) => {

    return (
        <span

            className={`${className} bg-tertiary dark:bg-primary text-neutral-light dark:text-neutral-dark font-semibold`}
        >
            {content}
        </span>
    );
};