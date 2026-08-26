<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { NegocioAlquiler } from '../domain/NegocioAlquiler';
import { sistemaFacade } from '../domain/SistemaFacade';
import LavanderiaForm from '../components/lavanderia/LavanderiaForm.vue';
import LavanderiaCola from '../components/lavanderia/LavanderiaCola.vue';
import { GestorComandos } from '../domain/commands/GestorComandos';
import { ComandoEnviarLavanderia } from '../domain/commands/ComandoEnviarLavanderia';

const negocio = NegocioAlquiler.getInstance();
const estado = negocio.estado;
const gestorComandos = new GestorComandos();

const enviosProcesados = ref<any[]>([]);
const mensajeExito = ref('');
const errorMensaje = ref('');
const colaRef = ref<InstanceType<typeof LavanderiaCola> | null>(null);

const agregarACola = (refBuscadaInput: string, prioridadAlta: boolean) => {
    errorMensaje.value = '';
    const refBuscada = refBuscadaInput.trim().toLowerCase();
    
    if (!refBuscada) {
        errorMensaje.value = 'Ingrese una referencia.';
        return;
    }

    const prendaExistente = estado.prendas.find(
        (p) => p.referencia.trim().toLowerCase() === refBuscada
    );
    if (!prendaExistente) {
        errorMensaje.value = 'La prenda no existe en el inventario general.';
        return;
    }

    const yaEnCola = estado.colaLavanderia.find(item => item.referencia.trim().toLowerCase() === refBuscada);
    if (yaEnCola) {
        errorMensaje.value = 'La prenda ya está en la cola de lavandería.';
        return;
    }

    if (prendaExistente.estado === 'EN_MANTENIMIENTO') {
        errorMensaje.value = 'La prenda YA se encuentra en lavandería/mantenimiento.';
        return;
    }

    negocio.agregarALavanderia({
        referencia: prendaExistente.referencia,
        nombre: prendaExistente.nombreGenerico,
        prioridad: prioridadAlta
    });
};

const enviarALavanderia = async (cantidad: number) => {
    enviosProcesados.value = [];
    mensajeExito.value = '';

    try {
        const itemsAEnviar = negocio.extraerDeLavanderia(cantidad);
        if (itemsAEnviar.length === 0) return;

        for (const item of itemsAEnviar) {
            // PATRÓN COMMAND: Crear comando y pasarlo al gestor
            const comando = new ComandoEnviarLavanderia(item.referencia, sistemaFacade);
            await gestorComandos.ejecutarComando(comando);
            enviosProcesados.value.push(item);
        }

        mensajeExito.value = `¡Se han enviado ${itemsAEnviar.length} prendas a lavandería con éxito!`;
        colaRef.value?.resetCantidad();
    } catch (error) {
        alert('Ocurrió un error al enviar a lavandería.');
        console.error(error);
    }
};

onMounted(() => {
    if (estado.prendas.length === 0) {
        sistemaFacade.cargarInventario();
    }
});
</script>

<template>
  <div class="p-6 max-w-7xl mx-auto">
    <h2 class="text-3xl font-bold mb-8 text-indigo-900 border-b-2 border-indigo-200 pb-2">Módulo de Lavandería</h2>

    <div v-if="mensajeExito" class="mb-6 p-4 bg-green-100 text-green-800 border-l-4 border-green-500 rounded-md shadow-sm">
      <p class="font-bold">{{ mensajeExito }}</p>
      <ul class="list-disc ml-5 mt-2 mb-3">
         <li v-for="item in enviosProcesados" :key="item.referencia">
            <span class="font-semibold">{{ item.referencia }}</span> - {{ item.nombre }}
         </li>
      </ul>
      <button @click="mensajeExito = ''" class="text-sm text-green-700 underline hover:text-green-900">Ocultar</button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <LavanderiaForm 
        :errorMensaje="errorMensaje" 
        @agregar="agregarACola" 
      />

      <LavanderiaCola 
        ref="colaRef"
        :cola="estado.colaLavanderia" 
        @procesar="enviarALavanderia" 
      />
    </div>
  </div>
</template>
