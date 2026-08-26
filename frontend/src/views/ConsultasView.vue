<template>
  <div class="p-6 max-w-7xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
        Consultas y Reportes
      </h1>
      <span class="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium tracking-wide border border-indigo-100 shadow-sm">
        Módulo Analítico
      </span>
    </div>

    <!-- Buscador y Filtros -->
    <div class="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
      <div class="flex flex-col md:flex-row md:items-end gap-6">
        
        <!-- Selector de Tipo de Consulta -->
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de Consulta</label>
          <select 
            v-model="tipoConsulta" 
            @change="limpiarResultados"
            class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-3 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors"
          >
            <option value="alquiler">Buscar Alquiler por Número</option>
            <option value="cliente">Alquileres Vigentes por Cliente</option>
            <option value="fecha">Alquileres por Fecha Programada</option>
            <option value="talla">Catálogo de Prendas por Talla</option>
          </select>
        </div>

        <!-- Input Dinámico según la selección -->
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-2">Parámetro de Búsqueda</label>
          
          <input v-if="tipoConsulta === 'alquiler'" type="number" v-model="parametro.numero" placeholder="Ej: 12" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-3 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" @keyup.enter="buscar" />
          
          <input v-if="tipoConsulta === 'cliente'" type="text" v-model="parametro.texto" placeholder="ID del Cliente (Ej: CLI-123)" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-3 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" @keyup.enter="buscar" />
          
          <input v-if="tipoConsulta === 'fecha'" type="date" v-model="parametro.fecha" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-3 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors" @keyup.enter="buscar" />
          
          <select v-if="tipoConsulta === 'talla'" v-model="parametro.talla" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-3 px-4 shadow-sm focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors">
            <option value="">Selecciona una talla...</option>
            <option value="XS">XS - Extra Pequeña</option>
            <option value="S">S - Pequeña</option>
            <option value="M">M - Mediana</option>
            <option value="L">L - Grande</option>
            <option value="XL">XL - Extra Grande</option>
            <option value="TU">Talla Única</option>
          </select>
        </div>

        <!-- Botón Buscar -->
        <div class="w-full md:w-auto">
          <button 
            @click="buscar" 
            :disabled="cargando || !esParametroValido"
            class="w-full md:w-auto flex items-center justify-center py-3 px-8 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="cargando" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            <svg v-else class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            {{ cargando ? 'Buscando...' : 'Buscar' }}
          </button>
        </div>
      </div>

      <!-- Errores -->
      <div v-if="errorMsg" class="mt-4 p-3 bg-red-50 text-red-700 text-sm font-medium rounded-lg border border-red-100 flex items-center">
        <svg class="w-5 h-5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        {{ errorMsg }}
      </div>
    </div>


    <!-- ZONA DE RESULTADOS -->
    <div v-if="busquedaRealizada" class="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
      
      <!-- 1. RESULTADO: Alquiler por Número -->
      <div v-if="tipoConsulta === 'alquiler' && resultadoAlquiler" class="p-6 md:p-8">
        <div class="flex items-center justify-between border-b border-gray-100 pb-6 mb-6">
          <h3 class="text-xl font-bold text-gray-800">Detalles del Alquiler #{{ resultadoAlquiler.numero_alquiler }}</h3>
          <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full shadow-sm" :class="[resultadoAlquiler.estado === 'PENDIENTE' ? 'bg-amber-100 text-amber-700' : resultadoAlquiler.estado === 'COMPLETADO' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700']">
            {{ resultadoAlquiler.estado }}
          </span>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Información General</h4>
            <div class="space-y-3 text-sm">
              <div class="flex justify-between py-2 border-b border-gray-50"><span class="text-gray-500">Cliente</span><span class="font-medium text-gray-900">{{ resultadoAlquiler.cliente_nombre }}</span></div>
              <div class="flex justify-between py-2 border-b border-gray-50"><span class="text-gray-500">Empleado</span><span class="font-medium text-gray-900">{{ resultadoAlquiler.empleado_nombre }}</span></div>
              <div class="flex justify-between py-2 border-b border-gray-50"><span class="text-gray-500">Fecha Prog.</span><span class="font-medium text-gray-900">{{ new Date(resultadoAlquiler.fecha_programada_alquiler).toLocaleDateString() }}</span></div>
              <div class="flex justify-between py-2 border-b border-gray-50"><span class="text-gray-500">Devolución Real</span><span class="font-medium text-gray-900">{{ resultadoAlquiler.fecha_devolucion_real ? new Date(resultadoAlquiler.fecha_devolucion_real).toLocaleDateString() : 'Pendiente' }}</span></div>
            </div>
          </div>
          <div>
            <h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Prendas Incluidas</h4>
            <ul class="space-y-2">
              <li v-for="(prenda, idx) in resultadoAlquiler.prendas" :key="idx" class="flex items-center text-sm font-medium text-gray-700 bg-gray-50/80 p-3 rounded-lg border border-gray-100">
                <svg class="h-4 w-4 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                {{ prenda || 'Prenda Desconocida' }}
              </li>
              <li v-if="!resultadoAlquiler.prendas || resultadoAlquiler.prendas.length === 0" class="text-sm text-gray-500 p-3">No hay prendas registradas.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 2. RESULTADO: Alquileres por Cliente (Vigentes) -->
      <div v-else-if="tipoConsulta === 'cliente' && resultadoCliente" class="p-6 md:p-8">
        <div class="mb-6 bg-indigo-50/50 p-6 rounded-xl border border-indigo-100/50">
          <h3 class="text-lg font-bold text-indigo-900 mb-1">{{ resultadoCliente.cliente.nombre }}</h3>
          <p class="text-sm text-indigo-600 font-medium">Historial de alquileres vigentes asociados al cliente.</p>
        </div>
        
        <div class="overflow-x-auto rounded-xl border border-gray-100">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50/80">
              <tr>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Nº</th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Fecha Prog.</th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Estado</th>
                <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Total Prendas</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 bg-white">
              <tr v-for="alq in resultadoCliente.alquileres" :key="alq.numero_alquiler">
                <td class="px-6 py-4 text-sm font-semibold text-indigo-600">#{{ alq.numero_alquiler }}</td>
                <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ new Date(alq.fecha_programada_alquiler).toLocaleDateString() }}</td>
                <td class="px-6 py-4 text-sm"><span class="px-2.5 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-gray-100 text-gray-700">{{ alq.estado }}</span></td>
                <td class="px-6 py-4 text-sm text-gray-700">{{ alq.prendas ? alq.prendas.length : 0 }} prendas</td>
              </tr>
              <tr v-if="!resultadoCliente.alquileres || resultadoCliente.alquileres.length === 0">
                <td colspan="4" class="px-6 py-8 text-center text-sm text-gray-500">El cliente no tiene alquileres vigentes.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 3. RESULTADO: Alquileres por Fecha -->
      <div v-else-if="tipoConsulta === 'fecha' && resultadosFiltroLista.length > 0" class="p-4 md:p-6">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Nº</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Cliente</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="alq in resultadosFiltroLista" :key="alq.numero_alquiler" class="hover:bg-gray-50">
              <td class="px-6 py-4 text-sm font-semibold text-indigo-600">#{{ alq.numero_alquiler }}</td>
              <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ alq.cliente_nombre }}</td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ alq.estado }}</td>
            </tr>
          </tbody>
        </table>
      </div>
 
      <!-- 4. RESULTADO: Prendas por Talla -->
      <div v-else-if="tipoConsulta === 'talla' && resultadosFiltroLista.length > 0" class="p-4 md:p-6">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Ref</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Tipo</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Nombre</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Color</th>
              <th class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="prenda in resultadosFiltroLista" :key="prenda.referencia" class="hover:bg-gray-50">
              <td class="px-6 py-4 text-sm text-gray-500">{{ prenda.referencia }}</td>
              <td class="px-6 py-4 text-sm font-bold text-gray-700">
                <span class="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">{{ prenda.tipo }}</span>
              </td>
              <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ prenda.nombre_generico }}</td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ prenda.color }}</td>
              <td class="px-6 py-4 text-sm">
                <span :class="prenda.estado === 'DISPONIBLE' ? 'text-emerald-600 font-medium' : 'text-amber-600 font-medium'">{{ prenda.estado }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- VACIÓ GENERAL -->
      <div v-else class="p-12 text-center text-gray-500">
        <svg class="mx-auto h-12 w-12 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p class="text-lg font-medium text-gray-600">No se encontraron resultados para tu búsqueda.</p>
        <p class="text-sm mt-1">Verifica los parámetros e intenta de nuevo.</p>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { sistemaFacade } from '../domain/SistemaFacade';

type TipoConsulta = 'alquiler' | 'cliente' | 'fecha' | 'talla';

const tipoConsulta = ref<TipoConsulta>('alquiler');
const parametro = reactive({
  numero: null as number | null,
  texto: '',
  fecha: new Date().toISOString().split('T')[0],
  talla: ''
});

const cargando = ref(false);
const errorMsg = ref('');
const busquedaRealizada = ref(false);

// Refs para almacenar resultados
const resultadoAlquiler = ref<any>(null);
const resultadoCliente = ref<any>(null);
const resultadosFiltroLista = ref<any[]>([]);

const esParametroValido = computed(() => {
  switch (tipoConsulta.value) {
    case 'alquiler': return !!parametro.numero;
    case 'cliente': return parametro.texto.trim().length > 0;
    case 'fecha': return !!parametro.fecha;
    case 'talla': return parametro.talla.length > 0;
    default: return false;
  }
});

const limpiarResultados = () => {
  busquedaRealizada.value = false;
  errorMsg.value = '';
  resultadoAlquiler.value = null;
  resultadoCliente.value = null;
  resultadosFiltroLista.value = [];
};

const buscar = async () => {
  if (!esParametroValido.value) return;

  limpiarResultados();
  cargando.value = true;

  try {
    switch (tipoConsulta.value) {
      case 'alquiler':
        resultadoAlquiler.value = await sistemaFacade.consultarAlquiler(parametro.numero!);
        break;
      case 'cliente':
        resultadoCliente.value = await sistemaFacade.consultarAlquileresPorCliente(parametro.texto.trim());
        break;
      case 'fecha':
        resultadosFiltroLista.value = await sistemaFacade.consultarAlquileresPorFecha(parametro.fecha as string);
        break;
      case 'talla':
        resultadosFiltroLista.value = await sistemaFacade.consultarPrendasPorTalla(parametro.talla);
        break;
    }
    busquedaRealizada.value = true;
  } catch (error: any) {
    console.error("Error en búsqueda:", error);
    if (error.response?.status === 404) {
      busquedaRealizada.value = true; // Para mostrar la vista de "Vacío general"
    } else {
      errorMsg.value = error.response?.data?.error || 'Ocurrió un error al procesar la búsqueda. Verifica la conexión o los datos.';
    }
  } finally {
    cargando.value = false;
  }
};
</script>
