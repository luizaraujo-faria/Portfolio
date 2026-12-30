import Foto from '../../assets/images/Minha_Foto.jpg';

export const QuemSou = () => {

    return (
        <div className="w-full grid grid-cols-1 gap-25 lg:grid-cols-[1fr_500px] lg:gap-0 justify-items-center items-center">

            <article className='flex flex-col gap-8 order-2 lg:order-1'>
                
                <div className='flex flex-col'>
                    <p className='subtitle'>QUEM <span>SOU</span></p>
                    <h2>Sobre mim</h2>
                </div>

                <div className="w-full pt-2 pb-2 pl-8 border-l-6 border-l-primary text-xl lg:text-2xl">
                    <p>Me chamo Luiz Henrique, tenho 18 anos e sou desenvolvedor de software, com foco em desenvolvimento Full Stack. Concluí o Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas pela Etec Professor Basilides de Godoy.</p>
                    <br />
                    <p>Estou constantemente estudando, pesquisando e desenvolvendo projetos para aprimorar meus conhecimentos e habilidades. Acredito que o aprendizado contínuo, a curiosidade e a disposição para explorar novas possibilidades são fundamentais para meu crescimento pessoal e profissional.</p>
                </div>

            </article>

            <img src={Foto} alt="Foto de Luiz Henrique" className='order-1 lg:oder-2 shadow-[6px_6px_0] shadow-secondary' />
        </div>
    );
};