import IconLinkedin from "../../assets/icons/Icon_Linkedin.svg?react"
import IconInstagram from "../../assets/icons/Icon_Instagram.svg?react"
import IconGithub from "../../assets/icons/Icon_GitHub.svg?react"
import IconWhatsapp from "../../assets/icons/Icon_Wpp.svg?react"
import { useTheme } from "../../hooks/useTheme";
import wallpaperDark from '../../assets/images/Textura_Contato_Escuro.svg';
import wallpaperLight from '../../assets/images/Textura_Contato_Claro.svg';
import { Form } from "./Form";
import { CanaisDiretos } from "./CanaisDiretos";
import type { Rede } from "../../types/Rede";
import { RedesSociais } from "../../components/ui/RedesSociais";

export const Contato = () => {

    const {isDarkMode} = useTheme();

    const wallpaper: string = isDarkMode ? wallpaperDark : wallpaperLight;

    const redes: Rede[] = [
        {
            icon: <IconWhatsapp className="size-6" aria-hidden="true" />,
            link: 'https://wa.me/5511990076535',
            label: "Fale comigo pelo Whatsapp"
        },
        {
            icon: <IconGithub className="size-6" aria-hidden="true" />,
            link: 'https://github.com/luizaraujo-faria',
            label: "Acessar Github."
        },
        {
            icon: <IconLinkedin className="size-6" aria-hidden="true" />,
            link: 'https://www.linkedin.com/in/luizaraujo-tech/',
            label: "Acessar Linkedin."
        },
        {
            icon: <IconInstagram className="size-6" aria-hidden="true" />,
            link: 'https://www.instagram.com/sh4olin_12/',
            label: "Acessar Instagram."
        },
    ];

    return (
        <section id="contato" className="w-full h-fit flex flex-col pb-10 lg:pb-40">

            <div
                style={{ backgroundImage: `url(${wallpaper})` }}
                className="w-auto h-40 lg:h-80 -m-8 lg:-m-12 bg-tertiary dark:bg-secondary bg-position-[center_bottom] bg-size-[120%] lg:bg-size-[100%] bg-no-repeat">
            </div>

            <div className="w-full h-fit lg:h-screen grid grid-rows-2 grid-cols-1 lg:flex lg:justify-between pb-20">

                <Form />

                <div className="order-1 lg:order-2 flex flex-col items-center lg:items-end gap-18">

                    <article className="w-full pt-20 lg:pt-40 lg:w-auto">
                        <p className="subtitle text-start"><span>CONECTE-SE</span></p>
                        <h2>Fale comigo</h2>
                    </article>

                    <CanaisDiretos />

                    <div className="lg:w-fit flex flex-col items-center lg:items-end gap-5">
                        <article className="w-full">
                            <h3 className="text-3xl font-bold text-nowrap">Redes sociais</h3>
                            <hr className="opacity-100 bg-secondary w-full border-none h-0.5" />
                        </article>

                        <RedesSociais redes={redes} className="size-6" />
                    </div>
                </div>
            </div>

        </section>
    );
};