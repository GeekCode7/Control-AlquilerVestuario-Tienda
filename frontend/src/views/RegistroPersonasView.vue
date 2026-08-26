<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { NegocioAlquiler } from '../domain/NegocioAlquiler';
import { sistemaFacade } from '../domain/SistemaFacade';
import { TipoPersona } from '../domain/models';
import PersonaForm from '../components/personas/PersonaForm.vue';
import PersonaTabla from '../components/personas/PersonaTabla.vue';

const negocio = NegocioAlquiler.getInstance();
const estado = negocio.estado;

const isLoading = ref(false);
const mensajeExito = ref('');
const errorMensaje = ref('');
const personaFormRef = ref<InstanceType<typeof PersonaForm> | null>(null);

const listaPersonas = computed(() => {
    const clientes = estado.clientes.map(c => ({
        ...c,
        identificador: c.id_persona || c.id_cliente,
        detalle: c.correo_electronico || 'N/A'
    }));
    
    const empleados = estado.empleados.map(e => ({
        ...e,
        identificador: e.id_persona || e.id_empleado,
        detalle: e.cargo || 'N/A'
    }));

    return [...clientes, ...empleados].sort((a, b) => 
        (a.nombre || '').localeCompare(b.nombre || '')
    );
});

const guardarPersona = async (tipo: TipoPersona, datosBase: any) => {
    errorMensaje.value = '';
    mensajeExito.value = '';
    isLoading.value = true;

    try {
        if (tipo === TipoPersona.CLIENTE) {
            await sistemaFacade.registrarCliente(datosBase);
            mensajeExito.value = 'Cliente registrado con éxito.';
        } else {
            await sistemaFacade.registrarEmpleado(datosBase);
            mensajeExito.value = 'Empleado registrado con éxito.';
        }
        
        personaFormRef.value?.limpiarFormulario();
    } catch (error: any) {
        console.error("Error registrando persona:", error);
        errorMensaje.value = error?.response?.data?.error || 'Ocurrió un error al registrar en la base de datos.';
    } finally {
        isLoading.value = false;
    }
};

onMounted(() => {
    sistemaFacade.cargarClientes();
    sistemaFacade.cargarEmpleados();
});
</script>

<template>
  <div class="max-w-7xl mx-auto p-6">
    <h2 class="text-3xl font-bold mb-8 text-indigo-900 border-b-2 border-indigo-200 pb-2">Registro de Usuarios</h2>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      <!-- Lado Izquierdo: Formulario -->
      <PersonaForm 
        ref="personaFormRef"
        :isLoading="isLoading"
        :mensajeExito="mensajeExito"
        :errorMensaje="errorMensaje"
        @submit-persona="guardarPersona"
        @update:error="errorMensaje = $event"
      />

      <!-- Lado Derecho: Lista de Registrados -->
      <PersonaTabla :personas="listaPersonas" />

    </div>
  </div>
</template>
