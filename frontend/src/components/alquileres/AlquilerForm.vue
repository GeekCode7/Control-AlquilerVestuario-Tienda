<template>
  <div class="lg:col-span-1 bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-fit">
    <div class="flex items-center space-x-3 mb-6">
      <div class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
      </div>
      <h2 class="text-xl font-bold text-gray-800">Registrar Alquiler</h2>
    </div>

    <form @submit.prevent="guardarAlquiler" class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">ID Cliente</label>
        <input type="text" v-model="formulario.idCliente" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" placeholder="Ej: CLI-123" required />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">ID Empleado</label>
        <input type="text" v-model="formulario.idEmpleado" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" placeholder="Ej: EMP-456" required />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">Fecha Programada</label>
        <input type="date" v-model="formulario.fechaProgramada" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" required />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">Días de Alquiler</label>
        <input type="number" min="1" v-model="formulario.dias" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" required />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Prendas (Disponibles)</label>
        <div class="bg-gray-50/50 border border-gray-200 rounded-xl overflow-hidden shadow-sm h-48 overflow-y-auto p-2">
          <div v-if="prendasDisponibles.length === 0" class="text-center text-sm text-gray-500 py-6">
            No hay prendas disponibles en este momento.
          </div>
          <label v-for="prenda in prendasDisponibles" :key="prenda.referencia" class="flex items-center p-3 hover:bg-white rounded-lg cursor-pointer transition-colors border border-transparent hover:border-indigo-100 hover:shadow-sm mb-1 group">
            <input type="checkbox" v-model="formulario.prendas" :value="prenda.referencia" class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded transition-colors" />
            <div class="ml-3 flex flex-col w-full">
              <div class="flex justify-between items-center w-full">
                <span class="text-sm font-semibold text-gray-800 group-hover:text-indigo-700 transition-colors">{{ (prenda as any).nombre_generico || prenda.nombreGenerico }}</span>
                <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">${{ new Intl.NumberFormat('es-CO').format((prenda as any).valor_alquiler || prenda.valorAlquiler) }}</span>
              </div>
              <span class="text-xs text-gray-500 shrink-0">Ref: {{ prenda.referencia }} | {{ prenda.talla }} | {{ prenda.color }}</span>
            </div>
          </label>
        </div>
        <p class="text-xs text-gray-500 mt-2 ml-1">Selecciona una o más prendas.</p>
      </div>

      <button type="submit" :disabled="guardando || formulario.prendas.length === 0" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        <svg v-if="guardando" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
        {{ guardando ? 'Registrando...' : 'Registrar Alquiler' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

defineProps<{
  prendasDisponibles: any[];
  guardando: boolean;
}>();

const emit = defineEmits<{
  (e: 'submit-alquiler', payload: any): void;
}>();

const formulario = reactive({
  idCliente: '' as string | number,
  idEmpleado: '' as string | number,
  fechaProgramada: new Date().toISOString().split('T')[0],
  prendas: [] as string[],
  dias: 1
});

const limpiarFormulario = () => {
  formulario.idCliente = '';
  formulario.idEmpleado = '';
  formulario.fechaProgramada = new Date().toISOString().split('T')[0];
  formulario.prendas = [];
  formulario.dias = 1;
};

defineExpose({ limpiarFormulario });

const guardarAlquiler = () => {
  emit('submit-alquiler', { ...formulario });
};
</script>
