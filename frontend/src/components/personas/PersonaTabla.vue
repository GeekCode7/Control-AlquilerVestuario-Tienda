<template>
  <div class="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-fit md:max-h-[700px]">
    <h3 class="text-xl font-semibold mb-6 flex items-center text-gray-800">
      <svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
      Directorio Actual
    </h3>
    
    <div class="overflow-y-auto flex-1 pr-2">
      <div v-if="personas.length === 0" class="text-center py-10 text-gray-500">
        Aún no hay usuarios registrados.
      </div>
        
      <ul class="divide-y divide-gray-200">
        <li v-for="persona in personas" :key="persona.identificador" class="py-4 flex hover:bg-gray-50 rounded-lg px-2 transition-colors">
          <div class="flex flex-col flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <p class="text-sm font-bold text-gray-900 truncate">
                {{ persona.nombre }}
              </p>
              <span :class="[
                'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                persona.tipo === 'CLIENTE' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
              ]">
                {{ persona.tipo }}
              </span>
            </div>
            <p class="text-xs text-gray-500 truncate flex gap-3">
              <span><strong class="font-medium mr-1">ID:</strong>{{ persona.identificador }}</span>
            </p>
            <p class="text-xs text-gray-500 truncate flex gap-3 mt-1">
              <span v-if="persona.tipo === 'CLIENTE'"><strong class="font-medium mr-1">Email:</strong>{{ persona.detalle }}</span>
              <span v-else><strong class="font-medium mr-1">Cargo:</strong>{{ persona.detalle }}</span>
            </p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ personas: any[] }>();
</script>
