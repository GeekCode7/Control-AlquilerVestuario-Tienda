<template>
  <div class="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
    <div class="flex items-center space-x-3 mb-6">
      <div class="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
      </div>
      <h2 class="text-xl font-bold text-gray-800">Registrar Nueva Prenda</h2>
    </div>
    
    <form @submit.prevent="submitForm" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <!-- Campos Comunes -->
        <div class="col-span-1 md:col-span-2 lg:col-span-3 pb-2 border-b border-gray-100">
          <label class="block text-sm font-semibold text-gray-700 mb-2">Tipo de Prenda</label>
          <div class="relative">
            <select v-model="formulario.tipo" class="w-full lg:w-1/3 appearance-none rounded-xl border-gray-200 bg-gray-50 py-3 px-4 pr-10 text-gray-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 font-medium" required>
              <option value="VESTIDO">Vestido</option>
              <option value="TRAJE">Traje</option>
              <option value="DISFRAZ">Disfraz</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 lg:right-2/3 flex items-center px-4 text-gray-500">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Referencia</label>
          <input type="text" v-model="formulario.referencia" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" placeholder="Ej: VST-001" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Nombre (Genérico)</label>
          <input type="text" v-model="formulario.nombreGenerico" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" placeholder="Ej: Vestido de Noche" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Color</label>
          <input type="text" v-model="formulario.color" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" placeholder="Ej: Rojo carmesí" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Marca</label>
          <input type="text" v-model="formulario.marca" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" placeholder="Opcional" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Talla</label>
          <input type="text" v-model="formulario.talla" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" placeholder="Ej: M, L, XL" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Precio de Alquiler ($)</label>
          <input type="number" v-model="formulario.valorAlquiler" class="w-full rounded-xl border-gray-200 bg-gray-50/50 py-2.5 px-4 shadow-sm transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500" min="0" step="0.01" required />
        </div>
      </div>

      <!-- Sección Polimórfica -->
      <div class="mt-8 pt-6 border-t border-gray-100">
        <h3 class="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Características Específicas</h3>
        
        <div class="overflow-hidden transition-all duration-500 relative rounded-xl">
          <!-- VESTIDO -->
          <div v-show="formulario.tipo === 'VESTIDO'" class="grid grid-cols-1 md:grid-cols-3 gap-5 bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-xl border border-pink-100">
            <div class="flex items-center bg-white/60 backdrop-blur-sm p-3.5 rounded-lg shadow-sm border border-pink-100/50">
              <input type="checkbox" v-model="formulario.tiene_pedreria" id="pedreria" class="h-5 w-5 text-pink-600 focus:ring-pink-500 border-pink-200 rounded transition-colors" />
              <label for="pedreria" class="ml-3 block text-sm font-medium text-gray-700 cursor-pointer select-none">Tiene Pedrería</label>
            </div>
            <div class="flex items-center bg-white/60 backdrop-blur-sm p-3.5 rounded-lg shadow-sm border border-pink-100/50">
              <input type="checkbox" v-model="formulario.es_largo" id="largo" class="h-5 w-5 text-pink-600 focus:ring-pink-500 border-pink-200 rounded transition-colors" />
              <label for="largo" class="ml-3 block text-sm font-medium text-gray-700 cursor-pointer select-none">Es Largo</label>
            </div>
            <div class="bg-white/60 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-pink-100/50 px-3.5">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Piezas</label>
              <input type="number" v-model="formulario.cantidad_piezas" class="w-full bg-transparent border-0 border-b-2 border-pink-200 focus:border-pink-500 focus:ring-0 p-1 text-sm font-medium text-gray-800 transition-colors" min="1" />
            </div>
          </div>

          <!-- TRAJE -->
          <div v-show="formulario.tipo === 'TRAJE'" class="grid grid-cols-1 md:grid-cols-2 gap-5 bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-100">
            <div class="bg-white/60 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-blue-100/50 px-3.5">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Tipo de Traje</label>
              <select v-model="formulario.corte" class="w-full bg-transparent border-0 border-b-2 border-blue-200 focus:border-blue-500 focus:ring-0 p-1 text-sm font-medium text-gray-800 transition-colors">
                <option value="GALA">Gala</option>
                <option value="EJECUTIVO">Ejecutivo</option>
                <option value="SMOKING">Smoking</option>
                <option value="FRAC">Frac</option>
                <option value="SASTRE">Sastre</option>
              </select>
            </div>
            <div class="bg-white/60 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-blue-100/50 px-3.5">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Aderezo</label>
              <select v-model="formulario.aderezo" class="w-full bg-transparent border-0 border-b-2 border-blue-200 focus:border-blue-500 focus:ring-0 p-1 text-sm font-medium text-gray-800 transition-colors">
                <option value="NINGUNO">Ninguno</option>
                <option value="CORBATA">Con Corbata</option>
                <option value="CORBATIN">Con Corbatín / Moño</option>
                <option value="PLASTRON">Con Plastrón</option>
              </select>
            </div>
          </div>

          <!-- DISFRAZ -->
          <div v-show="formulario.tipo === 'DISFRAZ'" class="grid grid-cols-1 md:grid-cols-2 gap-5 bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border border-amber-100">
            <div class="bg-white/60 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-amber-100/50 px-3.5">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Nombre del Personaje</label>
              <input type="text" v-model="formulario.tematica" class="w-full bg-transparent border-0 border-b-2 border-amber-200 focus:border-amber-500 focus:ring-0 p-1 text-sm font-medium text-gray-800 transition-colors" placeholder="Ej: Batman" />
            </div>
            <div class="bg-white/60 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-amber-100/50 px-3.5">
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Accesorios Incluidos</label>
              <input type="text" v-model="formulario.accesorios_incluidos" class="w-full bg-transparent border-0 border-b-2 border-amber-200 focus:border-amber-500 focus:ring-0 p-1 text-sm font-medium text-gray-800 transition-colors" placeholder="Ej: Máscara, capa" />
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end pt-5 border-t border-gray-100">
        <button type="submit" class="group relative px-7 py-3 font-semibold text-white bg-indigo-600 rounded-xl overflow-hidden shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:shadow-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          <span class="relative z-10 flex items-center">
            <svg class="w-5 h-5 mr-2 -ml-1 transition-transform group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
            Guardar Prenda
          </span>
          <div class="absolute inset-0 h-full w-full bg-gradient-to-r from-indigo-600 to-indigo-500 opacity-0 transition-opacity group-hover:opacity-100"></div>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import type { TipoPrenda, EstadoPrenda } from '../../domain/models';

const emit = defineEmits<{
  (e: 'submit-prenda', tipo: string, payload: any): void;
}>();

const formulario = reactive({
  tipo: 'VESTIDO' as TipoPrenda | string,
  referencia: '',
  nombreGenerico: '',
  color: '',
  marca: '',
  talla: '',
  valorAlquiler: null as number | null,
  estado: 'DISPONIBLE' as EstadoPrenda | string,
  tiene_pedreria: false,
  es_largo: false,
  cantidad_piezas: 1,
  corte: 'GALA',
  aderezo: 'NINGUNO',
  tematica: '',
  accesorios_incluidos: ''
});

const limpiarFormulario = () => {
  formulario.referencia = '';
  formulario.nombreGenerico = '';
  formulario.color = '';
  formulario.marca = '';
  formulario.talla = '';
  formulario.valorAlquiler = null;
  formulario.estado = 'DISPONIBLE';
  formulario.tiene_pedreria = false;
  formulario.es_largo = false;
  formulario.cantidad_piezas = 1;
  formulario.corte = 'GALA';
  formulario.aderezo = 'NINGUNO';
  formulario.tematica = '';
  formulario.accesorios_incluidos = '';
};

defineExpose({ limpiarFormulario });

const submitForm = () => {
  emit('submit-prenda', formulario.tipo, { ...formulario });
};
</script>
