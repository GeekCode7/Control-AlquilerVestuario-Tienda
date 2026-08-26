export enum TipoPersona {
    CLIENTE = 'CLIENTE',
    EMPLEADO = 'EMPLEADO'
}

export interface Persona {
    id_persona?: number;
    nombre: string;
    direccion?: string;
    telefono?: string;
    tipo: TipoPersona;
}

export interface Cliente extends Persona {
    id_cliente?: number;
    correo_electronico?: string;
}

export interface Empleado extends Persona {
    id_empleado?: number;
    cargo: string;
}
