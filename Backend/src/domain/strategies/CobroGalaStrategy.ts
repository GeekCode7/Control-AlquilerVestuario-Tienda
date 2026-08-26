import { IEstrategiaCobro } from './IEstrategiaCobro';

export class CobroGalaStrategy implements IEstrategiaCobro {
  calcularTotal(precioBase: number, dias: number): number {
    return (precioBase * dias) + 50000;
  }
}
