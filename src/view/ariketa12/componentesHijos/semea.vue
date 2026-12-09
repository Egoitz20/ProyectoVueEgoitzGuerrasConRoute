<script setup>

const emit = defineEmits(['inc', 'dec'])

function incrementar() {
  emit('inc')
}

function decrementar() {
  emit('dec')
}
</script>
<template>
  <button @click="incrementar">Incrementar</button>
  <button @click="decrementar">Decrementar</button>
</template>
