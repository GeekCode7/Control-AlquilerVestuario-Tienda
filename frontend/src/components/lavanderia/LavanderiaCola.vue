<template>
  <div class="bg-white p-6 rounded-lg shadow-md border border-gray-100 lg:col-span-2">
    <h3 class="text-xl font-semibold mb-4 text-gray-800 flex items-center">
      <svg class="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
      Cola Temporal (Memoria)
    </h3>
    
    <div class="overflow-x-auto rounded-lg border border-gray-200">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Orden</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Referencia</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
            <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Prioridad</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-if="cola.length === 0">
            <td colspan="4" class="px-6 py-8 text-center text-gray-500 italic">
              La cola está vacía. Agregue prendas a la izquierda.
            </td>
          </tr>
          <tr v-for="(item, index) in cola" :key="item.referencia" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">{{ index + 1 }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ item.referencia }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ item.nombre }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-center">
              <span v-if="item.prioridad" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                Alta
              </span>
              <span v-else class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                Normal
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Sección de Procesamiento -->
    <div class="mt-8 pt-6 border-t border-gray-200" v-if="cola.length > 0">
      <h4 class="text-lg font-medium text-gray-800 mb-4">Procesar Cola hacia Lavandería</h4>
      <div class="flex flex-col sm:flex-row items-end gap-4">
        <div class="w-full sm:w-1/3">
          <label class="block text-sm font-medium text-gray-700 mb-1">Cantidad a Extraer y Enviar</label>
          <input 
            v-model.number="cantidadATransferir" 
            type="number" 
            min="1" 
            :max="cola.length"
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
        </div>
        <button 
          @click="enviarALavanderia"
          class="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded shadow-sm transition duration-200 flex justify-center items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          Enviar a Lavandería
        </button>
      </div>
      <p class="text-xs text-gray-500 mt-2">
        Extraerá las primeras <span class="font-bold">{{ cantidadATransferir }}</span> prendas de la cola (respetando prioridad) y las actualizará en la Base de Datos.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{ cola: any[] }>();
const emit = defineEmits<{
  (e: 'procesar', cantidad: number): void;
}>();

const cantidadATransferir = ref(1);

const enviarALavanderia = () => {
  if (cantidadATransferir.value <= 0 || cantidadATransferir.value > props.cola.length) {
    alert('Cantidad inválida.');
    return;
  }
  emit('procesar', cantidadATransferir.value);
};

const resetCantidad = () => {
  cantidadATransferir.value = 1;
};

defineExpose({ resetCantidad });
</script>
