import { Card } from "../../components/ui/Card";
import { Flag } from "../../components/ui/Flag";
import { conhecimentos } from "../../data/conhecimento";

export const Conhecimentos = () => {

    return (
        <div className="w-full h-fit flex flex-col items-center gap-20 lg:gap-30 mt-15">
            
            <article className="text-center">
                <p className="subtitle"><span>TECNOLOGIAS</span> & <span>FERRAMENTAS</span></p>
                <h2>Conhecimentos</h2>
            </article>

            <div className="w-full grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-5">
                
                {conhecimentos.map((con) => (
                    <Card 
                        className="w-full min-h-60 gap-5"
                        title={con.titulo} 
                        icon={con.icon}
                        children={(
                            <div className="max-w-full flex-wrap flex gap-1 border-t-2 border-t-secondary pt-3">
                                {con.tecnologias.map((tec) => (
                                    <Flag 
                                        key={tec} 
                                        content={tec} 
                                        className="px-4 py-1 text-base"    
                                    />
                                ))}
                            </div>
                        )}                            
                    />
                ))}
            </div>
        </div>
    );
};