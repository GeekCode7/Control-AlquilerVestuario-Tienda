<template>
  <div class="lg:col-span-2 bg-white p-6 xl:p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center space-x-3">
        <div class="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
        </div>
        <h2 class="text-xl font-bold text-gray-800">Historial</h2>
      </div>
      <button @click="$emit('refrescar')" class="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center transition-colors">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        Refrescar
      </button>
    </div>

    <div class="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
      <table class="min-w-full divide-y divide-gray-200">
        <thead>
          <tr class="bg-gray-50/80">
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Nº</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Cliente</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Empleado</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha Prog.</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
            <th scope="col" class="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr v-for="alquiler in alquileres" :key="alquiler.numero_alquiler || Math.random()" class="hover:bg-indigo-50/50 transition-colors group">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">
              #{{ alquiler.numero_alquiler }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ alquiler.cliente_nombre || (alquiler as any).id_cliente || alquiler.id_cliente || (alquiler as any).idCliente }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {{ alquiler.empleado_nombre || (alquiler as any).id_empleado || alquiler.id_empleado || (alquiler as any).idEmpleado }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
              {{ new Date((alquiler as any).fecha_programada_alquiler || alquiler.fecha_programada_alquiler).toLocaleDateString('es-CO') }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm"
                    :class="[
                      alquiler.estado === 'ACTIVO' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 
                      alquiler.estado === 'FINALIZADO' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                      'bg-gray-100 text-gray-700 border border-gray-200'
                    ]">
                {{ alquiler.estado }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-center">
              <button 
                v-if="alquiler.estado === 'ACTIVO'"
                @click="$emit('devolver-prenda', Number(alquiler.numero_alquiler))"
                class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Registrar Devolución
              </button>
              <span v-else class="text-xs text-gray-400 font-medium italic">
                Devuelto
              </span>
            </td>
          </tr>
          <tr v-if="alquileres.length === 0">
            <td colspan="6" class="px-6 py-12 text-center text-sm text-gray-500 bg-gray-50/30">
              <svg class="mx-auto h-12 w-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              <p class="font-medium">No hay alquileres registrados.</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  alquileres: any[];
}>();

defineEmits<{
  (e: 'devolver-prenda', numero_alquiler: number): void;
  (e: 'refrescar'): void;
}>();
</script>
