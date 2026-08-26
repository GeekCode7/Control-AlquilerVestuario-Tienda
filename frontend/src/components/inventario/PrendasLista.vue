<template>
  <div class="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
    <div class="flex items-center space-x-3 mb-6">
      <div class="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
      </div>
      <h2 class="text-xl font-bold text-gray-800">Prendas Existentes</h2>
    </div>

    <div class="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
      <table class="min-w-full divide-y divide-gray-200">
        <thead>
          <tr class="bg-gray-50/80">
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Ref</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Nombre</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tipo</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Talla</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Color</th>
            <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Precio</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr v-for="prenda in prendas" :key="prenda.referencia" class="hover:bg-indigo-50/50 transition-colors group">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{{ prenda.referencia }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{{ (prenda as any).nombre_generico || prenda.nombreGenerico }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm" 
                    :class="{
                      'bg-pink-100 text-pink-700': prenda.tipo === 'VESTIDO',
                      'bg-blue-100 text-blue-700': prenda.tipo === 'TRAJE',
                      'bg-amber-100 text-amber-700': prenda.tipo === 'DISFRAZ'
                    }">
                {{ prenda.tipo }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{{ prenda.talla }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              <div class="flex items-center space-x-2">
                <span>{{ prenda.color }}</span>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">${{ new Intl.NumberFormat('es-CO').format((prenda as any).valor_alquiler || prenda.valorAlquiler) }}</td>
          </tr>
          <tr v-if="prendas.length === 0">
            <td colspan="6" class="px-6 py-12 text-center text-sm text-gray-500 bg-gray-50/30">
              <svg class="mx-auto h-12 w-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p class="font-medium">No hay prendas registradas en el inventario.</p>
              <p class="text-xs mt-1">Registra tu primera prenda usando el formulario de arriba.</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  prendas: any[];
}>();
</script>
