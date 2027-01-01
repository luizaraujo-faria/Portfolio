import type { Rede } from "../../types/Rede";

interface RedesSociaisProps {
    redes: Rede[];
    className: string;
}

export const RedesSociais = ({redes, className}: RedesSociaisProps) => {

    return (
        <div className='flex gap-3'>

            {redes.map((rede, i) => (
                <a 
                    key={i} href={rede.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={rede.label}
                    className={`text-tertiary dark:text-primary ${className}`}>
                    {rede.icon}
                </a>
            ))}
        </div>
    );
};