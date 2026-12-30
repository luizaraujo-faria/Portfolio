import IconLinkedin from "../assets/icons/Icon_Linkedin.svg?react"
import IconInstagram from "../assets/icons/Icon_Instagram.svg?react"
import IconGithub from "../assets/icons/Icon_GitHub.svg?react"
import { Button } from '../components/ui/Button';
import { useTheme } from '../hooks/useTheme';
import wallpaperDark from "../assets/images/Textura_Inicio_Escuro.svg";
import wallpaperLight from "../assets/images/Textura_Inicio_Claro.svg";

export const Inicio = () => {

    const {isDarkMode} = useTheme();

    const wallpaper: string = isDarkMode ? wallpaperDark : wallpaperLight;

    return (
        <section
            style={{ backgroundImage: `url(${wallpaper})` }}
            id='inicio' 
            className={`w-full h-screen bg-bottom-left bg-size-[200px] lg:bg-size-[700px] bg-no-repeat flex items-center justify-end`}>

            <div className='w-full lg:w-auto flex flex-col items-center gap-10 lg:items-end lg:gap-7 mt-56'>
                <article>
                    <p className="text-2xl lg:text-3xl font-semibold text-center lg:text-end"><span>Olá</span>, me chamo</p>
                    <h1 className="text-4xl lg:text-7xl font-bold">Luiz H. Araujo</h1>
                    
                    <div className='flex flex-col gap-6 lg:gap-0 lg:flex-row items-center justify-between'>
                        <p className="text-xl flex-nowrap lg:text-3xl font-semibold text-center lg:text-start">E sou <span>desenvolvedor de Software</span></p>
                        <div className='flex gap-2'>
                            <a href="https://github.com/luizaraujo-faria" target="_blank" rel="noopener noreferrer">
                                <IconGithub className="size-6 text-tertiary dark:text-primary" />
                            </a>
                            <a href="https://www.linkedin.com/in/luizaraujo-tech/" target="_blank" rel="noopener noreferrer">
                                <IconLinkedin className="size-6 text-tertiary dark:text-primary" />
                            </a>
                            <a href="https://www.instagram.com/sh4olin_12/" target="_blank" rel="noopener noreferrer">
                                <IconInstagram className="size-6 text-tertiary dark:text-primary" />
                            </a>
                        </div>
                    </div>
                </article>

                <div className='w-19/20 flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-5'>
                    <Button title={'conheça-me'} className={`border-2 ${isDarkMode ? 'border-secondary hover:bg-secondary hover:text-tertiary' : 'bg-transparent border-tertiary text-tertiary hover:bg-tertiary hover:text-primary'}`} />
                    <Button title={'fale comigo'} className={`${isDarkMode ? 'bg-primary text-tertiary hover:brightness-110' : 'bg-tertiary hover:bg-secondary text-primary hover:text-tertiary'}`} />
                </div>
            </div>
        </section>
    );
};