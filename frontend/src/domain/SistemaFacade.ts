import axiosInst from '../services/axios';
import { NegocioAlquiler } from './NegocioAlquiler';
import { PrendaFactory } from './PrendaFactory';
import type { Prenda, Cliente, Empleado, ServicioAlquiler } from './models';

// PATRÓN ESTRUCTURAL: Facade
// Simplifica la comunicación entre la UI de Vue y el Backend + el Estado Global
export class SistemaFacade {
    private negocio = NegocioAlquiler.getInstance();

    public async registrarPrenda(tipo: string, datos: any): Promise<void> {
        const nuevaPrenda = PrendaFactory.crearPrenda(tipo, datos);
        const response = await axiosInst.post('/prendas', nuevaPrenda);
        if (response.status === 201) {
            await this.cargarInventario();
        }
    }

    public async registrarCliente(datos: Partial<Cliente>): Promise<void> {
        const response = await axiosInst.post('/clientes', datos);
        if (response.status === 201) {
            await this.cargarClientes();
        }
    }

    public async realizarAlquiler(idCliente: string | number, idEmpleado: string | number, fechaProgramada: Date | string, prendas: string[], dias: number = 1): Promise<any> {
        const payload = {
            idCliente,
            idEmpleado,
            fechaProgramada,
            prendas,
            dias
        };
        const response = await axiosInst.post('/alquileres', payload);
        if (response.status === 201) {
            await this.cargarInventario();
            await this.cargarAlquileres();
            return response.data;
        }
    }

    public async registrarDevolucion(numeroAlquiler: number): Promise<void> {
        const response = await axiosInst.put(`/alquileres/${numeroAlquiler}/devolucion`);
        if (response.status === 200) {
            await this.cargarInventario();
            await this.cargarAlquileres();
        }
    }

    public async cargarInventario(): Promise<void> {
        try {
            const response = await axiosInst.get<any[]>('/prendas');
            const prendasMapeadas: Prenda[] = response.data.map(p => ({
                ...p,
                nombreGenerico: p.nombre_generico || p.nombreGenerico,
                valorAlquiler: p.valor_alquiler || p.valorAlquiler
            }));
            this.negocio.setPrendas(prendasMapeadas);
        } catch (error) {
            console.error("Error cargando inventario:", error);
        }
    }

    public async cargarClientes(): Promise<void> {
        try {
            const response = await axiosInst.get<Cliente[]>('/clientes');
            this.negocio.setClientes(response.data);
        } catch (error) {
            console.error("Error cargando clientes:", error);
        }
    }

    public async registrarEmpleado(datos: Partial<Empleado>): Promise<void> {
        const response = await axiosInst.post('/empleados', datos);
        if (response.status === 201) {
            await this.cargarEmpleados();
        }
    }

    public async cargarEmpleados(): Promise<void> {
        try {
            const response = await axiosInst.get<Empleado[]>('/empleados');
            this.negocio.setEmpleados(response.data);
        } catch (error) {
            console.error("Error cargando empleados:", error);
        }
    }

    public async cargarAlquileres(): Promise<void> {
        try {
            const response = await axiosInst.get<ServicioAlquiler[]>('/alquileres');
            this.negocio.setAlquileres(response.data);
        } catch (error) {
            console.error("Error cargando alquileres:", error);
        }
    }

    // --- MÓDULO DE CONSULTAS ---  

    public async consultarAlquiler(numero: number): Promise<any> {
        const response = await axiosInst.get(`/consultas/alquiler/${numero}`);
        return response.data;
    }

    public async consultarAlquileresPorCliente(idCliente: string): Promise<any> {
        const response = await axiosInst.get(`/consultas/cliente/${idCliente}`);
        return response.data;
    }

    public async consultarAlquileresPorFecha(fecha: string): Promise<any> {
        const response = await axiosInst.get(`/consultas/fecha/${fecha}`);
        return response.data;
    }

    public async consultarPrendasPorTalla(talla: string): Promise<any> {
        const response = await axiosInst.get(`/consultas/prendas/talla/${talla}`);
        return response.data;
    }

    // --- MÓDULO DE LAVANDERÍA ---
    public async procesarEnvioLavanderia(cantidad: number): Promise<any[]> {
        const itemsAEnviar = this.negocio.extraerDeLavanderia(cantidad);
        if (itemsAEnviar.length === 0) return [];

        const referencias = itemsAEnviar.map(item => item.referencia);

        await axiosInst.put('/prendas/lavanderia', { referencias });
        await this.cargarInventario();

        return itemsAEnviar;
    }

    public async enviarPrendaLavanderia(referencia: string): Promise<void> {
        await axiosInst.put('/prendas/lavanderia', { referencias: [referencia] });
        await this.cargarInventario();
    }
}


export const sistemaFacade = new SistemaFacade();
