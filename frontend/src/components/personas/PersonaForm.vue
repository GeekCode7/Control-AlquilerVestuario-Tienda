<template>
  <div class="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-fit">
    <!-- Selector de Tipo -->
    <div class="flex bg-gray-100 rounded-lg p-1 mb-8">
      <button 
        @click="resetTipo(TipoPersona.CLIENTE)"
        :class="[
          'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200',
          tipoRegistro === TipoPersona.CLIENTE 
            ? 'bg-white shadow text-indigo-700' 
            : 'text-gray-500 hover:text-gray-700'
        ]"
      >
        Nuevo Cliente
      </button>
      <button 
        @click="resetTipo(TipoPersona.EMPLEADO)"
        :class="[
          'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200',
          tipoRegistro === TipoPersona.EMPLEADO 
            ? 'bg-white shadow text-indigo-700' 
            : 'text-gray-500 hover:text-gray-700'
        ]"
      >
        Nuevo Empleado
      </button>
    </div>

    <form @submit.prevent="submitForm" class="space-y-5">
      <!-- Mensajes de Alerta -->
      <div v-if="mensajeExito" class="p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        {{ mensajeExito }}
      </div>
      
      <div v-if="errorMensaje" class="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
          {{ errorMensaje }}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Documento de Identidad (ID)</label>
          <input v-model="idPersona" type="text" required placeholder="Ej. 1234567890 o CLI-001" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
          <input v-model="nombre" type="text" required placeholder="Juan Pérez" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input v-model="telefono" type="tel" placeholder="+57 300 123 4567" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
          <input v-model="direccion" type="text" placeholder="Calle 123 #45-67" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>

        <!-- Campos Dinámicos -->
        <div v-if="tipoRegistro === TipoPersona.CLIENTE" class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
          <input v-model="correoElectronico" type="email" placeholder="usuario@correo.com" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>

        <div v-if="tipoRegistro === TipoPersona.EMPLEADO" class="md:col-span-2">
          <label class="block text-sm font-medium text-gray-700 mb-1">Cargo</label>
          <input v-model="cargo" type="text" placeholder="Ej. Vendedor, Cajero" class="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none">
        </div>
      </div>

      <div class="pt-4 border-t mt-6">
        <button 
          type="submit" 
          :disabled="isLoading"
          class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          {{ isLoading ? 'Guardando...' : (tipoRegistro === TipoPersona.CLIENTE ? 'Registrar Cliente' : 'Registrar Empleado') }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TipoPersona } from '../../domain/models';

defineProps<{
  errorMensaje: string;
  mensajeExito: string;
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'submit-persona', tipo: TipoPersona, baseDatos: any): void;
  (e: 'update:error', msg: string): void;
}>();

const tipoRegistro = ref<TipoPersona>(TipoPersona.CLIENTE);
const idPersona = ref('');
const nombre = ref('');
const telefono = ref('');
const direccion = ref('');
const correoElectronico = ref('');
const cargo = ref('');

const resetTipo = (tipo: TipoPersona) => {
  tipoRegistro.value = tipo;
  emit('update:error', '');
};

const submitForm = () => {
  emit('update:error', '');
  if (!idPersona.value || !nombre.value) {
    emit('update:error', 'El documento de identidad y el nombre son obligatorios.');
    return;
  }

  const baseDatos = {
    idPersona: idPersona.value,
    nombre: nombre.value,
    telefono: telefono.value,
    direccion: direccion.value,
    correo_electronico: correoElectronico.value,
    cargo: cargo.value
  };

  emit('submit-persona', tipoRegistro.value, baseDatos);
};

const limpiarFormulario = () => {
  idPersona.value = '';
  nombre.value = '';
  telefono.value = '';
  direccion.value = '';
  correoElectronico.value = '';
  cargo.value = '';
};

defineExpose({ limpiarFormulario });
</script>
