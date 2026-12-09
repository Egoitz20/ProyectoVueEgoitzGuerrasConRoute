<script setup>
import { ref, onMounted } from 'vue'
import { getEvents } from '../services/openData'

const eventos = ref([])
const cargando = ref(false)
const error = ref('')

async function cargarEventos() {
  cargando.value = true
  error.value = ''

  try {
    eventos.value = await getEvents()
  } catch (err) {
    console.error(err)
    error.value = 'Error con productos.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarEventos)
</script>

<template>
  <h4>Eventos</h4>

  <p v-if="cargando">Cargando productos...</p>

  <p v-else-if="error">Error al cargar: {{ error }}</p>

  <p v-else-if="eventos.length === 0">No hay eventos disponibles.</p>

  <div v-else>
    <p>Total de eventos: {{ eventos.totalItems }}</p>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="event in eventos.items" :key="event.id">
          <td>
            {{ event.id }}
          </td>
          <td>
            {{ event.nameEu }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>

th, td {
  border: 1px solid black;
  text-align: center;
}

</style>
