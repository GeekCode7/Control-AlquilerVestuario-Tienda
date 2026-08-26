import { reactive } from 'vue';
import type { Prenda, Cliente, Empleado, ServicioAlquiler } from './models';
import type { ISujeto, IObservador } from './ObserverPattern';
interface ItemLavanderia {
    referencia: string;
    nombre: string;
    prioridad: boolean;
}

interface EstadoNegocio {
    prendas: Prenda[];
    clientes: Cliente[];
    empleados: Empleado[];
    alquileres: ServicioAlquiler[];
    colaLavanderia: ItemLavanderia[];
}

// PATRÓN CREACIONAL: Singleton
export class NegocioAlquiler implements ISujeto {
    private static instance: NegocioAlquiler;
    public estado: EstadoNegocio;
    private observadores: IObservador[] = [];

    private constructor() {
        this.estado = reactive<EstadoNegocio>({
            prendas: [],
            clientes: [],
            empleados: [],
            alquileres: [],
            colaLavanderia: []
        });
    }

    public static getInstance(): NegocioAlquiler {
        if (!NegocioAlquiler.instance) {
            NegocioAlquiler.instance = new NegocioAlquiler();
        }
        return NegocioAlquiler.instance;
    }

    // Setters
    public setPrendas(prendas: Prenda[]) {
        this.estado.prendas = prendas;
        this.notificarObservadores();
    }

    public setClientes(clientes: Cliente[]) {
        this.estado.clientes = clientes;
    }

    public setEmpleados(empleados: Empleado[]) {
        this.estado.empleados = empleados;
    }

    public setAlquileres(alquileres: ServicioAlquiler[]) {
        this.estado.alquileres = alquileres;
    }

    // --- MÓDULO DE LAVANDERÍA ---
    public agregarALavanderia(item: ItemLavanderia) {
        if (item.prioridad) {
            this.estado.colaLavanderia.unshift(item); // Alta prioridad al inicio
        } else {
            this.estado.colaLavanderia.push(item); // Baja prioridad al final
        }
    }

    public extraerDeLavanderia(cantidad: number): ItemLavanderia[] {
        return this.estado.colaLavanderia.splice(0, cantidad);
    }

    // --- PATRÓN OBSERVER (Implementación ISujeto) ---
    public agregarObservador(o: IObservador): void {
        this.observadores.push(o);
    }

    public eliminarObservador(o: IObservador): void {
        this.observadores = this.observadores.filter(obs => obs !== o);
    }

    public notificarObservadores(): void {
        for (const o of this.observadores) {
            o.actualizar();
        }
    }
}
