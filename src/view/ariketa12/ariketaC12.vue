<script setup>
import componenteHijo from './componenteHijo.vue'
import { ref } from 'vue'

const contadorPadre = ref(0)

function incrementar() {
  contadorPadre.value++
}
</script>

<template>
  <h2>Aita -> Semea</h2>

  <h3>Hola padre</h3>
  <button @click="incrementar">Incrementar</button>

  <h3>Soy el hijo</h3>
  <componenteHijo :contadorHijo="contadorPadre" />

  <h2>Semea -> Aita</h2>

  <h3>Hola hijo</h3>
  <componenteHijo :contadorHijo="contadorPadre" />

  <h3>Soy el padre</h3>
  <button @click="incrementar">Incrementar</button>
</template>
