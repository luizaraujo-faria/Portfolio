import { Button } from "../../components/ui/Button";

export const Form = () => {

    return (
        <form 
            action="" 
            method="" 
            className="order-2 mt-10 lg:mt-0 lg:order-1 w-auto -mx-8 lg:w-140 h-fit flex flex-col gap-10 p-5 lg:p-10 bg-neutral-light-2 dark:bg-neutral-dark-2 shadow-[6px_6px_0] shadow-secondary dark:shadow-primary">

            <div className="w-full flex flex-col gap-6">
                <label className="text-xl text-neutral-dark dark:text-neutral-light">
                    Seu nome:
                    <input 
                        type="text" 
                        placeholder="Nome completo"
                        required
                        className="w-full h-14 p-2 text-xl font-normal bg-neutral-light text-neutral-dark dark:text-neutral-light dark:bg-neutral-dark active:outline-none focus:outline-none focus:border-secondary focus:border-2" />
                </label>

                <label className="text-xl text-neutral-dark dark:text-neutral-light">
                    Seu email:
                    <input 
                        type="email" 
                        placeholder="Ex: 'fulano@email.com'"
                        required
                        className="w-full h-14 p-2 text-xl font-normal bg-neutral-light text-neutral-dark dark:text-neutral-light dark:bg-neutral-dark active:outline-none focus:outline-none focus:border-secondary focus:border-2" />
                </label>

                <label className="text-xl text-neutral-dark dark:text-neutral-light">
                    Seu telefone:
                    <input 
                        type="tel" 
                        placeholder="(xx) xxxx-xxxx"
                        required
                        className="w-full h-14 p-2 text-xl font-normal bg-neutral-light text-neutral-dark dark:text-neutral-light dark:bg-neutral-dark active:outline-none focus:outline-none focus:border-secondary focus:border-2" />
                </label>

                <label className="text-xl text-neutral-dark dark:text-neutral-light">
                    Assunto:
                    <textarea 
                        required
                        placeholder="Sua mensagem"
                        className="w-full h-50 p-2 text-xl resize-none bg-neutral-light text-neutral-dark dark:text-neutral-light dark:bg-neutral-dark active:outline-none focus:outline-none focus:border-secondary focus:border-2"
                        name="" 
                        id=""></textarea>
                </label>
            </div>

            <Button title={"Enviar"} className=" text-neutral-light dark:text-neutral-dark bg-tertiary dark:bg-secondary" />
        </form>
    );
};