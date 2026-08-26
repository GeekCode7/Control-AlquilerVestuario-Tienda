import type { IComando } from './IComando';
import type { SistemaFacade } from '../SistemaFacade';

export class ComandoEnviarLavanderia implements IComando {
    private referencia: string;
    private facade: SistemaFacade;

    constructor(referencia: string, facade: SistemaFacade) {
        this.referencia = referencia;
        this.facade = facade;
    }

    async ejecutar(): Promise<void> {
        await this.facade.enviarPrendaLavanderia(this.referencia);
    }
}
