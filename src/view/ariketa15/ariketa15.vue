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

// Ariketa 17b

function eliminarUsuario(usuarioId) {
  usuarioId.eliminado = true
}
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>City</th>
        <!-- Ariketa 17b -->
        <th>Boton</th>
      </tr>
    </thead>
    <tbody>
      <Transition v-for="user in usuarios" :key="user.id">
        <tr v-if="!user.eliminado">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.address.city }}</td>
          <!-- Ariketa 17b -->
          <td><button @click="eliminarUsuario(user)" class="borrado">Borrar</button></td>
        </tr>
      </Transition>
    </tbody>
  </table>
</template>

<style scoped>
th,
td {
  border: 1px solid black;
}

.borrado {
  padding: 16px;
  background: lightblue;
  border-radius: 8px;
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.4s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
