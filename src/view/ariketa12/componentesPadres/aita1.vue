<script setup>
import { ref } from 'vue'
import ContadorUno from '../componentesHijos/semea.vue'

const contador = ref(0)

function incrementar() {
  contador.value++
}

function decrementar() {
  contador.value--
}
</script>

<template>
  <h2>Aita 1 (Arikera 12a) -> Semea </h2>

  <h3>{{ contador }}</h3>

  <ContadorUno @inc="incrementar" @dec="decrementar" />
</template>
