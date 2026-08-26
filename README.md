# Sistema de Gestión de Alquiler de Vestuarios 👔👗

Esta es una aplicación Full-Stack desarrollada para administrar de manera eficiente un negocio de alquiler de prendas formales (trajes, vestidos, etc.). El sistema permite controlar el inventario, gestionar clientes y empleados, procesar alquileres/devoluciones y administrar los envíos a lavandería.

## 🚀 Tecnologías Utilizadas

**Frontend:**
* Vue 3 (Composition API)
* Vite
* Tailwind CSS
* TypeScript
* Axios (para peticiones HTTP)

**Backend:**
* Node.js
* Express.js
* PostgreSQL (Base de datos relacional)
* TypeScript

## 🏗️ Arquitectura y Patrones de Diseño

Este proyecto fue estructurado aplicando principios de código limpio y patrones de diseño de software para garantizar su escalabilidad y mantenibilidad:

1. **Factory Method (Patrón Creacional):** Implementado en `src/domain/PrendaFactory.ts`. Se encarga de instanciar los diferentes tipos de prendas (Vestidos, Trajes, etc.) encapsulando la lógica de creación y asegurando que cada prenda tenga los atributos correctos según su tipo.
2. **Singleton (Patrón Creacional/Estado):** Implementado en `src/domain/NegocioAlquiler.ts`. Mantiene una única instancia global del estado del negocio en memoria (Frontend). Es vital para manejar la "Cola de Lavandería" de forma temporal antes de procesar el envío masivo a la base de datos.
3. **Facade / Fachada (Patrón Estructural):** Implementado en `src/domain/SistemaFacade.ts`. Oculta la complejidad de las peticiones HTTP (Axios) y la lógica de negocio, ofreciendo a las Vistas (Componentes de Vue) una interfaz simple y directa para comunicarse con el Backend.

## 📋 Prerrequisitos

Para ejecutar este proyecto localmente, necesitas tener instalado:
* [Node.js](https://nodejs.org/) (v16 o superior)
* [PostgreSQL](https://www.postgresql.org/) (v12 o superior) y una herramienta de gestión como pgAdmin o DBeaver.

## ⚙️ Configuración e Instalación

### 1. Restauración de la Base de Datos (PostgreSQL)
Para garantizar el correcto funcionamiento de los tipos de datos estrictos (ENUMs) y las relaciones, se incluye un archivo de respaldo (backup) de la base de datos.

1. Abre pgAdmin (o tu gestor de preferencia) y crea una nueva base de datos vacía (por ejemplo, `alquiler_vestuarios_db`).
2. Haz clic derecho sobre la base de datos recién creada y selecciona **Restore (Restaurar)**.
3. Busca y selecciona el archivo de backup incluido en este proyecto (`db_atuendos.sql`).
4. Ejecuta la restauración. Esto creará todas las tablas, tipos de datos y los registros de prueba.

*(Alternativa por consola: `psql -U postgres -d alquiler_vestuarios_db -f ruta/al/archivoDeBackup.sql`)*

### 2. Configuración del Backend
1. Abre una terminal y navega a la carpeta del backend: `cd Backend`
2. Instala las dependencias necesarias: `npm install`
3. Configura las variables de entorno: Crea un archivo `.env` en la raíz del Backend basándote en el archivo de ejemplo (`.env.example`) con tus credenciales de PostgreSQL:
   ```env.example
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña de porstgres
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=alquiler_vestuarios_db
   PORT=3000

4. Iniciar el servidor del backend: `npm run dev`

### 3. Configuración del Frontend
1. Abre una terminal y navega a la carpeta del frontend: `cd frontend`
2. Instala las dependencias necesarias: `npm install`
3. Iniciar el servidor del frontend: `npm run dev`
4. Abre tu navegador en la ruta que indique Vite (usualmente http://localhost:5173).

### 📖 Guía de Uso Rápido (Flujo del Sistema)

Para probar el sistema correctamente, sigue este orden:

1. **Usuarios**: Ve a la pestaña "Usuarios" y registra al menos un Cliente y un Empleado.
2. **Inventario**: Ve a la pestaña "Inventario" y registra nuevas prendas (Vestidos o Trajes).
3. **Gestión de Alquileres**: Utiliza los IDs de los usuarios y selecciona prendas disponibles para registrar un alquiler. Las prendas pasarán automáticamente a estado "ALQUILADO".
4. **Devoluciones**: En la misma pestaña de alquileres, en la tabla de historial, haz clic en "Registrar Devolución" para que la prenda vuelva a estar "DISPONIBLE".
5. **Lavandería**: Ve a la pestaña "Lavandería", busca una prenda por su Referencia (ej. TRJ-001), agrégala a la cola temporal y envíala para procesar el lote.
6. **Consultas**: Usa el módulo de reportes para buscar el historial por cliente, fecha o ID de ticket.

### 👨‍💻 Autor

**Carlos Andres Doncel** - Estudiante de Ingeniería de Software - Ucompensar
