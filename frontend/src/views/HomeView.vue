<template>
  <div class="p-6 max-w-7xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
        Resumen del Negocio
      </h1>
      <span class="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium tracking-wide border border-indigo-100 shadow-sm">
        Dashboard Principal
      </span>
    </div>

    <!-- Panel de KPIs -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <!-- Tarjeta 1: Total Prendas -->
      <StatCard 
        title="Total Prendas" 
        :value="totalPrendas"
        border-color-class="border-slate-100"
        icon-bg-class="bg-slate-100"
        icon-text-class="text-slate-600"
        value-text-class="text-slate-800"
      >
        <template #icon>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
        </template>
      </StatCard>

      <!-- Tarjeta 2: Disponibles -->
      <StatCard 
        title="Disponibles" 
        :value="prendasDisponibles"
        border-color-class="border-emerald-100"
        side-bar-class="bg-emerald-500"
        icon-bg-class="bg-emerald-50"
        icon-text-class="text-emerald-600"
      >
        <template #icon>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </template>
      </StatCard>

      <!-- Tarjeta 3: Alquiladas -->
      <StatCard 
        title="Alquiladas" 
        :value="prendasAlquiladas"
        border-color-class="border-amber-100"
        side-bar-class="bg-amber-500"
        icon-bg-class="bg-amber-50"
        icon-text-class="text-amber-600"
      >
        <template #icon>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </template>
      </StatCard>

      <!-- Tarjeta 4: Lavandería -->
      <StatCard 
        title="Lavandería" 
        :value="prendasLavanderia"
        border-color-class="border-purple-100"
        side-bar-class="bg-purple-500"
        icon-bg-class="bg-purple-50"
        icon-text-class="text-purple-600"
      >
        <template #icon>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
        </template>
      </StatCard>

    </div>

    <!-- Historial de Alquileres Recientes -->
    <div class="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
      <div class="flex items-center space-x-3 mb-6 border-b border-slate-100 pb-4">
        <div class="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
        </div>
        <h2 class="text-lg font-bold text-slate-800">Alquileres Recientes</h2>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200">
          <thead>
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Número</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Cliente</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha Programada</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="alquiler in ultimosAlquileres" :key="alquiler.numero_alquiler || Math.random()" class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">#{{ alquiler.numero_alquiler }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">{{ alquiler.cliente_nombre || (alquiler as any).id_cliente || alquiler.id_cliente }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{{ new Date((alquiler as any).fecha_programada_alquiler || alquiler.fecha_programada_alquiler).toLocaleDateString('es-CO') }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm"
                      :class="[
                        alquiler.estado === 'ACTIVO' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 
                        alquiler.estado === 'FINALIZADO' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                      ]">
                  {{ alquiler.estado }}
                </span>
              </td>
            </tr>
            <tr v-if="ultimosAlquileres.length === 0">
              <td colspan="4" class="px-6 py-8 text-center text-sm text-slate-500">
                No hay alquileres recientes.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import StatCard from '../components/dashboard/StatCard.vue';
import { NegocioAlquiler } from '../domain/NegocioAlquiler';
import { sistemaFacade } from '../domain/SistemaFacade';
import type { IObservador } from '../domain/ObserverPattern';

const negocio = NegocioAlquiler.getInstance();
const estado = negocio.estado;

// Estado local reactivo explícitamente actualizado por el patron observador
const totalPrendas = ref(0);
const prendasDisponibles = ref(0);
const prendasAlquiladas = ref(0);
const prendasLavanderia = ref(0);

// Implementación concreta del observador para el Dashboard
class DashboardObserver implements IObservador {
    actualizar(): void {
        totalPrendas.value = estado.prendas.length;
        prendasDisponibles.value = estado.prendas.filter(p => p.estado === 'DISPONIBLE').length;
        prendasAlquiladas.value = estado.prendas.filter(p => p.estado === 'ALQUILADO').length;
        prendasLavanderia.value = estado.prendas.filter(p => p.estado === 'EN_MANTENIMIENTO').length;
    }
}

const observador = new DashboardObserver();

onMounted(async () => {
    // Registrar el observador
    negocio.agregarObservador(observador);
    observador.actualizar(); // Update initial state

    await Promise.all([
        sistemaFacade.cargarInventario(),
        sistemaFacade.cargarAlquileres()
    ]);
});

onUnmounted(() => {
    // Eliminar la suscripción del observador
    negocio.eliminarObservador(observador);
});

const ultimosAlquileres = computed(() => {
    return estado.alquileres.slice(0, 5);
});
</script>
