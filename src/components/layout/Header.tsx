import { useEffect, useState } from "react";
import IconWhatsapp from "../../assets/icons/Icon_Wpp.svg?react"
import { useTheme } from "../../hooks/useTheme";
import Logo_1 from '../../assets/images/Logo_1.svg';
import Logo_2 from '../../assets/images/Logo_2.svg';

export const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const {isDarkMode, toggleTheme} = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        setIsScrolled(scrollTop > 0);
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("overflow-hidden", menuOpen);

        return () => {
            document.documentElement.classList.remove("overflow-hidden");
        };
    }, [menuOpen]);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    }

    const handleNavigation = () => {
        document.documentElement.classList.remove("overflow-hidden");
        setMenuOpen(false);
    };

    return (
        <header className={`w-full flex items-center justify-between fixed z-60 transition-all duration-500 ${isScrolled ? 'h-20 lg:h-16 bg-neutral-light-2 dark:bg-neutral-dark-2' : 'bg-transparent h-25 lg:h-36'}`}>
            
            {isDarkMode ? (<img src={Logo_2} alt="Logo" />) : (<img src={Logo_1} alt="Logo" />)}
            

            <div 
                onClick={toggleMenu} 
                className={`w-9 h-6 flex lg:hidden items-center justify-center relative before:absolute before:top-0 before:w-full before:h-0.5 before:bg-neutral-dark dark:before:bg-neutral-light before:transition-all before:duration-300 after:transition-all after:duration-300 after:absolute after:bottom-0 after:w-full after:h-0.5 after:bg-neutral-dark dark:after:bg-neutral-light ${menuOpen ? 'before:w-1/4 before:rotate-45 before:top-1/2 after:w-1/4 after:-rotate-45 after:bottom-1/2' : ''}`}>
                
                <div className={`${menuOpen ? 'w-0' : 'w-full'} transition-all duration-300 absolute h-0.5 bg-neutral-dark dark:bg-neutral-light`}></div>
            </div>

            <nav className={`absolute transition-all duration-300 ease-in ${menuOpen ? 'translate-x-0 lg:translate-x-0' : 'translate-x-full lg:translate-x-0'} w-full h-[90vh] bg-neutral-light dark:bg-neutral-dark p-8 mt-20 top-0 left-0 flex-col flex gap-y-10 z-40 lg:bg-transparent lg:dark:bg-transparent lg:mt-0 lg:p-0 lg:static lg:w-auto lg:h-auto lg:flex-row lg:flex lg:items-center lg:justify-center lg:gap-9`}>
                <ul className="flex-col flex pt-5 lg:flex-row lg:pt-0 lg:items-center lg:justify-center gap-6">
                    <li><a href="#inicio" onClick={handleNavigation} className="text-xl font-normal nav-link">INÍCIO</a></li>
                    <li><a href="#sobre-mim" onClick={handleNavigation} className="text-xl font-normal nav-link">SOBRE MIM</a></li>
                    <li><a href="#projetos" onClick={handleNavigation} className="text-xl font-normal nav-link">PROJETOS</a></li>
                    <li><a href="#experiencia" onClick={handleNavigation} className="text-xl font-normal nav-link">EXPERIÊNCIA</a></li>
                    <li><a href="#contato" onClick={handleNavigation} className="text-xl font-normal nav-link">CONTATO</a></li>
                </ul>

                <a 
                    href="https://wa.me/5511990076535" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Fale comigo pelo Whatsapp"
                    >
                    <IconWhatsapp className="size-8 text-tertiary dark:text-secondary" />
                </a>

                <div className={`w-22 h-8 ${isDarkMode ? 'bg-primary' : 'bg-secondary'} rounded-full flex items-center p-0.5 relative cursor-pointer`} onClick={toggleTheme}>

                    <div className={`w-7 h-7 bg-tertiary rounded-full flex items-center justify-center transition-all duration-300 ${isDarkMode ? 'translate-x-[195%]' : ''}`}>

                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={` size-6 text-secondary ${isDarkMode ? 'hidden' : ''}`}>
                            <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
                        </svg>

                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`size-5 text-primary ${isDarkMode ? 'block' : 'hidden'}`}>
                            <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z" clipRule="evenodd" />
                        </svg>


                    </div>
                </div>
            </nav>
        </header>
    );
};