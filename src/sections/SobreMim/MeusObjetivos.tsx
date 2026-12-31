import { Card } from "../../components/ui/Card";
import { objetivos } from "../../data/obejetivos";

export const MeusObjetivos = () => {

    return (

        <div className="w-full flex flex-col items-center gap-25">

            <article className="flex flex-col items-center">
                <h2>Meus objetivos</h2>
                <p className="subtitle">PARA <span>EVOLUIR</span> COMO <span>PROFISSIONAL</span></p>
            </article>

            <div className="w-full flex flex-col lg:flex-row gap-5">

                {objetivos.map((objetivo, index) => (
                    <Card
                        key={index}
                        title={objetivo.title}
                        description={objetivo.description}
                        icon={objetivo.icon}
                        className="h-65 w-full lg:h-55 gap-10"
                    />
                ))}                
            </div>
        </div>
    );
}