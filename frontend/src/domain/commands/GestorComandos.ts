import type { IComando } from './IComando';

// Invocador
export class GestorComandos {
    async ejecutarComando(comando: IComando): Promise<void> {
        await comando.ejecutar();
    }
}
