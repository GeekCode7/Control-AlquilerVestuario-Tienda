<template>
  <div class="p-6 max-w-5xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
        Gestión de Inventario
      </h1>
      <span class="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium tracking-wide border border-indigo-100 shadow-sm">
        Módulo de Prendas
      </span>
    </div>

    <!-- Formulario para Registrar Prenda -->
    <PrendaForm ref="prendaFormRef" @submit-prenda="guardarPrenda" />

    <!-- Tabla de Inventario -->
    <PrendasLista :prendas="listaPrendas" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import { sistemaFacade } from '../domain/SistemaFacade';
import { NegocioAlquiler } from '../domain/NegocioAlquiler';
import PrendaForm from '../components/inventario/PrendaForm.vue';
import PrendasLista from '../components/inventario/PrendasLista.vue';

const negocio = NegocioAlquiler.getInstance();
const listaPrendas = computed(() => negocio.estado.prendas);
const prendaFormRef = ref<InstanceType<typeof PrendaForm> | null>(null);

const guardarPrenda = async (tipo: string, datosPrenda: any) => {
  try {
    await sistemaFacade.registrarPrenda(tipo, datosPrenda);
    prendaFormRef.value?.limpiarFormulario();
  } catch (error) {
    console.error('Error al guardar la prenda:', error);
  }
};

onMounted(async () => {
  await sistemaFacade.cargarInventario();
});
</script>
