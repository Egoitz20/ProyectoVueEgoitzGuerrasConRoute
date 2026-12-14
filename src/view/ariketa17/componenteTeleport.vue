<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <button @click="open = true">Ireki Modal</button>

  <Teleport to="#modals">
    <!-- Este id="modals" está en el fichero index.html -->
    <div v-if="open" class="modala">
      <p>Kaixo Modal!</p>
      <button @click="open = false">Itxi</button>
    </div>
  </Teleport>
</template>

<style scoped>
.modala {
  position: fixed;
  z-index: 999;
  top: 20%;
  left: 50%;
  width: 300px;
  margin-left: -150px;
  border: 1px solid black;
  border-radius: 15px;
  padding: 2rem;
}
</style>
