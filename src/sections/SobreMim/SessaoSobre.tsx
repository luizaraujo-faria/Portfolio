import { MeusObjetivos } from "./MeusObjetivos";
import { QuemSou } from "./QuemSou";

export const Sobre = () => {

    return (
        <section className="w-full h-fit pt-40 pb-30 flex flex-col items-center gap-50">

            <QuemSou />

            <MeusObjetivos />

        </section>
    );
};