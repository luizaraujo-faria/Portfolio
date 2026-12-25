interface ButtonProps {
    children?: React.ReactNode;
    onClick?: () => void;
    title: string;
    className?: string;
}

export const Button = ({ title, className, onClick }: ButtonProps) => {

    return (
        <button className={`w-full h-14 bg-tertiary text-primary text-2xl font-semibold transition-all duration-300 ${className}`} onClick={onClick}>
            {title.toUpperCase()}
        </button>
    );
};