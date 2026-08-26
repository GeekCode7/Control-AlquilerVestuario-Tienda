import { TipoPrenda } from './models';

// PATRÓN CREACIONAL: Factory Method
export class PrendaFactory {
    public static crearPrenda(tipo: string, datos: any): any {
        const base = {
            referencia: datos.referencia,
            nombreGenerico: datos.nombreGenerico,
            color: datos.color,
            marca: datos.marca || '',
            talla: datos.talla,
            valorAlquiler: Number(datos.valorAlquiler),
            tipo: tipo,
            estado: datos.estado
        };

        switch (tipo) {
            case TipoPrenda.VESTIDO:
            case 'VESTIDO':
                return {
                    ...base,
                    detalle: {
                        tiene_pedreria: datos.tiene_pedreria || false,
                        es_largo: datos.es_largo || false,
                        cantidad_piezas: datos.cantidad_piezas || 1
                    }
                };
            case TipoPrenda.TRAJE:
            case 'TRAJE':
                return {
                    ...base,
                    detalle: {
                        tipo: datos.corte ? datos.corte.toUpperCase() : 'GALA',
                        aderezo: datos.aderezo ? datos.aderezo.toUpperCase() : 'NINGUNO'
                    }
                };
            case TipoPrenda.DISFRAZ:
            case 'DISFRAZ':
                return {
                    ...base,
                    detalle: {
                        tematica: datos.tematica || '',
                        accesorios_incluidos: datos.accesorios_incluidos || ''
                    }
                };
            default:
                throw new Error(`Tipo de prenda no soportado por el Factory: ${tipo}`);
        }
    }
}
