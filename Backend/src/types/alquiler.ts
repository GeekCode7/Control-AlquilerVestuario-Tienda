export interface CrearAlquilerRequest {
    idCliente: number;
    idEmpleado: number;
    fechaProgramada: Date;
    prendas: string[]; // Array de referencias de prendas
    dias?: number; // Días del alquiler
}
