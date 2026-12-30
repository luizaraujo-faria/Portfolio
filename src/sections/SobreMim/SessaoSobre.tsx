import { MeusObjetivos } from "./MeusObjetivos";
import { MinhaTrajetoria } from "./MinhaTrajetoria";
import { QuemSou } from "./QuemSou";

export const Sobre = () => {

    return (
        <section id="sobre-mim" className="w-full h-fit pt-40 pb-0 flex flex-col items-center gap-30 lg:gap-55">

            <QuemSou />
            <MeusObjetivos />
            <MinhaTrajetoria />

        </section>
    );
};