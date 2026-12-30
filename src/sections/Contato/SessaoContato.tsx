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
            icon: <IconWhatsapp className="size-6" />,
            link: 'https://wa.me/5511990076535'
        },
        {
            icon: <IconGithub className="size-6" />,
            link: 'https://github.com/luizaraujo-faria'
        },
        {
            icon: <IconLinkedin className="size-6" />,
            link: 'https://www.linkedin.com/in/luizaraujo-tech/'
        },
        {
            icon: <IconInstagram className="size-6" />,
            link: 'https://www.instagram.com/sh4olin_12/'
        },
    ];

    return (
        <section id="contato" className="w-full h-fit flex flex-col pb-40">

            <div
                style={{ backgroundImage: `url(${wallpaper})` }}
                className="w-auto h-80 -m-12 bg-tertiary dark:bg-secondary bg-position-[center_bottom] bg-size-[200px] lg:bg-size-[100%] bg-no-repeat">
            </div>

            <div className="w-full h-screen flex justify-between pb-20">

                <Form />

                <div className="flex flex-col items-end gap-18">

                    <article className="pt-40 ">
                        <p className="subtitle text-start"><span>CONECTE-SE</span></p>
                        <h2>Fale comigo</h2>
                    </article>

                    <CanaisDiretos />

                    <div className="w-fit flex flex-col items-end gap-5">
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