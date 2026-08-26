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
    referencia: string;
    nombreGenerico: string;
    marca?: string;
    talla: string;
    color: string;
    valorAlquiler: number;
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

export enum TipoPersona {
    CLIENTE = 'CLIENTE',
    EMPLEADO = 'EMPLEADO'
}

export interface Persona {
    id_persona?: string | number;
    nombre: string;
    direccion?: string;
    telefono?: string;
    tipo: TipoPersona;
}

export interface Cliente extends Persona {
    id_cliente?: string | number;
    correo_electronico?: string;
}

export interface Empleado extends Persona {
    id_empleado?: string | number;
    cargo: string;
}

export interface ServicioAlquiler {
    numero_alquiler?: string | number;
    fecha_programada_alquiler: Date | string;
    fecha_devolucion_real?: Date | string;
    id_cliente: string | number;
    id_empleado: string | number;
    cliente_nombre?: string;
    empleado_nombre?: string;
    estado: string;
    prendas?: string[]; // Referencias de prendas u objetos Prenda
}
