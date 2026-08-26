<template>
  <div class="bg-white p-6 rounded-lg shadow-md border border-gray-100 h-fit">
    <h3 class="text-xl font-semibold mb-4 text-gray-800 flex items-center">
      <svg class="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
      Agregar a la Cola
    </h3>
    
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Referencia de Prenda</label>
        <input 
          v-model="referenciaFiltro" 
          type="text" 
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Ej. VEST-001"
          @keyup.enter="agregarACola"
        >
      </div>
      
      <div class="flex items-center">
        <input 
          v-model="esPrioridadAlta" 
          type="checkbox" 
          id="prioridad" 
          class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        >
        <label for="prioridad" class="ml-2 block text-sm text-gray-900 font-medium cursor-pointer">
          Prioridad Alta (Al inicio de la cola)
        </label>
      </div>

      <p v-if="errorMensaje" class="text-red-500 text-sm font-medium">{{ errorMensaje }}</p>
      
      <button 
        @click="agregarACola"
        class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200"
      >
        Agregar a la Cola Temporal
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{ errorMensaje: string }>();
const emit = defineEmits<{
  (e: 'agregar', referencia: string, prioridad: boolean): void;
}>();

const referenciaFiltro = ref('');
const esPrioridadAlta = ref(false);

const agregarACola = () => {
  emit('agregar', referenciaFiltro.value, esPrioridadAlta.value);
};

const limpiarFormulario = () => {
  referenciaFiltro.value = '';
  esPrioridadAlta.value = false;
};

defineExpose({ limpiarFormulario });
</script>
