import IconGithub from '../assets/icons/Icon_GitHub.svg';
import IconLinkedin from '../assets/icons/Icon_Linkedin.svg';
import IconInstagram from '../assets/icons/Icon_Instagram.svg';
import { Button } from '../components/ui/Button';

export const Inicio = () => {

    return (
        <section id='inicio' className="w-full h-screen bg-[url('../assets/images/Textura_Inicio_Claro.png')] bg-bottom-left bg-size-[600px] bg-no-repeat flex items-center justify-end">

            <div className='flex flex-col items-end gap-7 mt-56'>
                <article>
                    <p className="text-3xl font-semibold text-end"><span>Olá</span>, me chamo</p>
                    <h1 className="text-7xl font-bold">Luiz H. Araujo</h1>
                    
                    <div className='flex items-center justify-between'>
                        <p className="text-3xl font-semibold text-start">E sou <span>desenvolvedor de Software</span></p>
                        <div className='flex gap-2'>
                            <a href="" about="_blank"><img src={IconGithub} alt="GitHub" /></a>
                            <a href="" about="_blank"><img src={IconLinkedin} alt="LinkedIn" /></a>
                            <a href="" about="_blank"><img src={IconInstagram} alt="Instagram" /></a>
                        </div>
                    </div>
                </article>

                <div className='w-19/20 flex items-center justify-between gap-5'>
                    <Button title={'conheça-me'} className='bg-transparent border-2 border-tertiary text-tertiary hover:bg-tertiary hover:text-primary' />
                    <Button title={'fale comigo'} className='hover:bg-secondary hover:text-tertiary' />
                </div>
            </div>
        </section>
    );
};