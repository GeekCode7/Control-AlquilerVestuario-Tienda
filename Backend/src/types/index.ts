export enum TipoPrenda {
    VESTIDO = 'VESTIDO',
    TRAJE = 'TRAJE',
    DISFRAZ = 'DISFRAZ'
}

export enum EstadoPrenda {
    DISPONIBLE = 'DISPONIBLE',
    ALQUILADO = 'ALQUILADO',
    EN_MANTENIMIENTO = 'EN_MANTENIMIENTO',
    DADO_DE_BAJA = 'DADO_DE_BAJA'
}

export interface Prenda {
    referencia: string; // PK
    nombre_generico: string;
    marca?: string;
    talla: string;
    color: string;
    valor_alquiler: number;
    estado: EstadoPrenda;
    tipo: TipoPrenda;
}

export interface VestidoDama extends Prenda {
    tiene_pedreria: boolean;
    es_largo: boolean;
    cantidad_piezas: number;
}

export interface TrajeCaballero extends Prenda {
    corte: string;
    incluye_chaleco: boolean;
}

export interface Disfraz extends Prenda {
    tematica: string;
    accesorios_incluidos: string;
}
