<script setup>
import { ref } from 'vue'

const contenido = ref('')

const usuarios = [
  { id: 1, nombre: 'Egoitz', apellido: 'Guerras' },
  { id: 2, nombre: 'Mikel', apellido: 'Clavero' },
  { id: 3, nombre: 'Ainhoa', apellido: 'Saez' },
]

function saludarUsuario(user) {
  alert('Hola ' + user)
}

function verEvento(e) {
  console.log(e.target)
}

function recibirID(id, e) {
  console.log(id)
  console.log(e.target.id)
}

function mostrarValor(e) {
  contenido.value = e.target.value
}
</script>

<template>
  <div>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>NOMBRE</th>
          <th>APELLIDO</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in usuarios" :key="usuario.id">
          <td>
            {{ usuario.id }}
          </td>
          <td>
            {{ usuario.nombre }}
          </td>
          <td>
            {{ usuario.apellido }}
          </td>
          <td>
            <button @click="saludarUsuario(usuario.nombre)">Saludar Usario</button>
            <button id="importante" @click="verEvento($event)">Ver evento</button>
            <button id="id-evento" @click="recibirID(usuario.id, $event)">
              Recibir ID y Evento
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <p> {{ contenido }}</p>

  <div>
    <input @input="mostrarValor($event)" />
  </div>
</template>

<style scoped>
th,
td {
  border: 1px solid black;
}
</style>
