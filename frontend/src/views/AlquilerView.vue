<template>
  <div class="p-6 max-w-7xl mx-auto space-y-8">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
        Gestión de Alquileres
      </h1>
      <span class="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium tracking-wide border border-indigo-100 shadow-sm">
        Módulo Operativo
      </span>
    </div>

    <!-- Mensajes de Alerta -->
    <div v-if="mensaje" :class="[`p-4 rounded-xl border flex items-center shadow-sm`, tipoMensaje === 'exito' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800']">
      <svg v-if="tipoMensaje === 'exito'" class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <svg v-else class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <span class="font-medium">{{ mensaje }}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Formulario Nuevo Alquiler -->
      <AlquilerForm
        ref="alquilerFormRef"
        :prendas-disponibles="prendasDisponibles"
        :guardando="guardando"
        @submit-alquiler="guardarAlquiler"
      />

      <!-- Historial de Alquileres -->
      <HistorialTabla 
        :alquileres="listaAlquileres"
        @devolver-prenda="guardarDevolucion"
        @refrescar="cargarDatos"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue';
import { sistemaFacade } from '../domain/SistemaFacade';
import { NegocioAlquiler } from '../domain/NegocioAlquiler';
import AlquilerForm from '../components/alquileres/AlquilerForm.vue';
import HistorialTabla from '../components/alquileres/HistorialTabla.vue';

const negocio = NegocioAlquiler.getInstance();

const guardando = ref(false);
const mensaje = ref('');
const tipoMensaje = ref<'exito' | 'error'>('exito');
const alquilerFormRef = ref<InstanceType<typeof AlquilerForm> | null>(null);

const listaAlquileres = computed(() => negocio.estado.alquileres);

// Filtra SÓLO las prendas que están disponibles
const prendasDisponibles = computed(() => {
  return negocio.estado.prendas.filter(prenda => prenda.estado === 'DISPONIBLE');
});

const cargarDatos = async () => {
  await Promise.all([
    sistemaFacade.cargarInventario(),
    sistemaFacade.cargarAlquileres()
  ]);
};

onMounted(() => {
  cargarDatos();
});

const mostrarMensaje = (texto: string, tipo: 'exito' | 'error') => {
  mensaje.value = texto;
  tipoMensaje.value = tipo;
  setTimeout(() => {
    mensaje.value = '';
  }, 5000);
};

const guardarAlquiler = async (payload: any) => {
  if (!payload.idCliente || !payload.idEmpleado || !payload.fechaProgramada || payload.prendas.length === 0 || !payload.dias) {
    mostrarMensaje('Por favor completa todos los campos y selecciona al menos una prenda', 'error');
    return;
  }

  try {
    guardando.value = true;
    
    // El facade espera idCliente, idEmpleado, fechaProgramada, prendas y dias
    const response = await sistemaFacade.realizarAlquiler(
      payload.idCliente,
      payload.idEmpleado,
      payload.fechaProgramada,
      payload.prendas,
      payload.dias
    );

    const costoFormat = new Intl.NumberFormat('es-CO').format(response.valor_total || 0);
    mostrarMensaje(`Alquiler registrado exitosamente. Costo Total: $${costoFormat}`, 'exito');
    alquilerFormRef.value?.limpiarFormulario();
    
  } catch (error: any) {
    console.error('Error al registrar alquiler:', error);
    // Extraer mensaje del backend si existe
    const errorMsg = error.response?.data?.error || 'No se pudo registrar el alquiler. Verifica los datos.';
    mostrarMensaje(errorMsg, 'error');
  } finally {
    guardando.value = false;
  }
};

const guardarDevolucion = async (numero: number) => {
  if (!confirm('¿Estás seguro de registrar la devolución de este alquiler? Las prendas asociadas volverán a estar disponibles.')) {
    return;
  }

  try {
    await sistemaFacade.registrarDevolucion(numero);
    mostrarMensaje('Devolución registrada con éxito. Las prendas están disponibles nuevamente.', 'exito');
  } catch (error: any) {
    console.error('Error al registrar devolución:', error);
    const errorMsg = error.response?.data?.error || 'No se pudo procesar la devolución.';
    mostrarMensaje(errorMsg, 'error');
  }
};
</script>
