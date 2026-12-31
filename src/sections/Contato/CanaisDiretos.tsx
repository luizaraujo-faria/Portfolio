export const CanaisDiretos = () => {

    return (
        <div className="w-full lg:w-auto flex flex-col gap-8 items-end">
            <div className="border-r-6 border-r-primary pr-8 pt-4 pb-4 flex flex-col gap-8 w-full lg:w-120 bg-neutral-light-2 dark:bg-neutral-dark-2">
                <div className="text-end">
                    <span className="subtitle">EMAIL</span>
                    <p className="text-xl font-normal">luiz308araujofarias@gmail.com</p>
                </div>

                <div className="text-end">
                    <span className="subtitle">TELEFONE</span>
                    <p className="text-xl font-normal">(11) 9 9007 - 6535</p>
                </div>
            </div>

            <div className="border-r-6 border-r-primary pr-8 pt-4 pb-4 flex flex-col gap-8 w-full lg:w-80 bg-neutral-light-2 dark:bg-neutral-dark-2">
                <div className="text-end">
                    <p className="text-xl font-normal">São Paulo, SP - Brasil</p>
                </div>
            </div>
        </div>
    );
};