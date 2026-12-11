<script setup>
import { obtenerUsuarios } from './composable'
import { ref, onMounted } from 'vue'

const usuarios = ref([])
const cargando = ref(false)
const error = ref('')

async function cargarUsuarios() {
  cargando.value = true
  error.value = ''

  try {
    usuarios.value = await obtenerUsuarios()
  } catch (err) {
    console.error(err)
    error.value = 'Error con productos.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarUsuarios)
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>City</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in usuarios" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.address.city }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
th,
td {
  border: 1px solid black;
}
</style>
