<script setup lang="ts">
</script>

<template>
  <div id="app-container">
    <header class="app-header">
      <h1>Sistema Para Alquiler de Vestuarios</h1>
      <nav>
        <router-link to="/">Dashboard</router-link>
        <router-link to="/personas">Usuarios</router-link>
        <router-link to="/prendas">Inventario de Prendas</router-link>
        <router-link to="/alquiler">Gestión de Alquileres</router-link>
        <router-link to="/consultas">Consultas y Reportes</router-link>
        <router-link to="/lavanderia">Lavandería</router-link>
      </nav>
    </header>
    <main class="app-main">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
#app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background-color: #1a1a2e;
  color: #ffffff;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.app-header nav {
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.app-header nav a {
  color: #a8b2d1;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: color 0.3s ease;
}

.app-header nav a:hover {
  color: #64ffda;
}

.app-header nav a.router-link-exact-active {
  color: #64ffda;
  border-bottom: 2px solid #64ffda;
  padding-bottom: 4px;
}

.app-main {
  flex-grow: 1;
  padding: 2rem;
  background-color: #f8f9fa;
  color: #333;
}
</style>
