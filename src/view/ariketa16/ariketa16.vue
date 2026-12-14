<script setup>
import { shallowRef } from 'vue'
import Perfil from './components/Perfil.vue'
import Configuracion from './components/Configuracion.vue'
import Notificaciones from './components/Notificaciones.vue'

const vistaActual = shallowRef(Perfil)
</script>

<template>
  <nav>
    <button @click="vistaActual = Perfil">Perfil</button>

    <button @click="vistaActual = Configuracion">Configuración</button>

    <button @click="vistaActual = Notificaciones">Notificaciones</button>
  </nav>

  <component :is="vistaActual" />
</template>
