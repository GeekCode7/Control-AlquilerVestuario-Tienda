import { IEstrategiaCobro } from './IEstrategiaCobro';

export class CobroNormalStrategy implements IEstrategiaCobro {
  calcularTotal(precioBase: number, dias: number): number {
    return precioBase * dias;
  }
}
