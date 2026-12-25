import { useState } from "react";
import ico_whatsapp from "../../assets/icons/Icon_wpp.svg"

export const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    return (
        <header className="w-full h-26 flex items-center justify-between fixed z-50">

            <img src="/Logo_1.svg" alt="Logo" />

            <div 
                onClick={toggleMenu} 
                className={`w-10 h-6 flex sm:hidden items-center justify-center relative before:absolute before:top-0 before:w-full before:h-0.5 before:bg-neutral-dark before:transition-all before:duration-300 after:transition-all after:duration-300 after:absolute after:bottom-0 after:w-full after:h-0.5 after:bg-neutral-dark ${isMenuOpen ? 'before:w-1/4 before:rotate-45 before:top-1/2 after:w-1/4 after:-rotate-42 after:bottom-1/2' : ''}`}>
                
                <div className={`${isMenuOpen ? 'w-0' : 'w-full'} transition-all duration-300 absolute h-0.5 bg-neutral-dark`}></div>
            </div>

            <nav className={`absolute transition-all duration-300 ease-in ${isMenuOpen ? 'translate-x-0 sm:translate-x-0' : 'translate-x-full sm:translate-x-0'} w-full h-[85vh] bg-neutral-light-2 p-8 mt-26 top-0 left-0 flex-col flex gap-y-10 z-50 sm:bg-transparent sm:mt-0 sm:p-0 sm:static sm:w-auto sm:h-auto sm:flex-row sm:flex sm:items-center sm:justify-center sm:gap-9`}>
                <ul className="flex-col flex pt-5 sm:flex-row sm:pt-0 sm:items-center sm:justify-center gap-6">
                    <li><a href="#inicio" className="text-2xl font-medium nav-link">INÍCIO</a></li>
                    <li><a href="#sobre-mim" className="text-2xl font-medium nav-link">SOBRE MIM</a></li>
                    <li><a href="#projetos" className="text-2xl font-medium nav-link">PROJETOS</a></li>
                    <li><a href="#experiencia" className="text-2xl font-medium nav-link">EXPERIÊNCIA</a></li>
                    <li><a href="#contato" className="text-2xl font-medium nav-link">CONTATO</a></li>
                </ul>

                <a href="https://wa.me/5511990076535" target="_blank" rel="noopener noreferrer">
                    <img src={ico_whatsapp} alt="Whatsapp" />
                </a>

                <div className="w-22 h-8 bg-secondary rounded-full flex items-center p-0.5">

                    <div className="w-7 h-7 bg-tertiary rounded-full flex items-center justify-center">

                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-secondary">
                            <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
                        </svg>
                    </div>
                </div>
            </nav>
        </header>
    );
};