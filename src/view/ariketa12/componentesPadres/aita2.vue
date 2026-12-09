<script setup>
import { ref } from 'vue'
import ContadorUno from '../componentesHijos/semea.vue';

const contador = ref(0)

function incrementar() {
  contador.value += 2
}

function decrementar() {
  contador.value -= 2
}
</script>

<template>
  <h2>Aita 2 (Arikera 12b) -> Semea </h2>

  <h3>{{ contador }}</h3>
  <ContadorUno @inc="incrementar" @dec="decrementar" />
</template>
