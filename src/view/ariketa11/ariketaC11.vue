<script setup>
import { ref } from 'vue'
import componenteHijo from './componenteHijo.vue'

const contadorPadre = ref(0)

function incrementar() {
  contadorPadre.value++
}
</script>

<template>
  <button @click="incrementar">Incrementar</button>
  <componenteHijo :contadorHijo="contadorPadre" />
</template>
