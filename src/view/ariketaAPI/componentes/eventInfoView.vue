<script setup>
import { ref, onMounted } from 'vue'
import { getEventsInfo } from '../services/openData'
import { useRoute } from 'vue-router'

const route = useRoute()
const idEvento = route.params.id
const evento = ref([])

const cargando = ref(false)
const error = ref('')

async function cargarEventos() {
  cargando.value = true
  error.value = ''

  try {
    evento.value = await getEventsInfo(idEvento)
  } catch (err) {
    console.error(err)
    error.value = 'Error con productos.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarEventos)
</script>

<template>
  <div>
    <ul>
      <li>{{ evento.id }}</li>
      <li>{{ evento.type }}</li>
      <li>{{ evento.typeEs }}</li>
      <li>{{ evento.nameEs }}</li>
      <li>{{ evento.sourceUrlEs }}</li>
      <li>{{ evento.priceEs }}</li>
      <li>{{ evento.municipalityEs }}</li>
      <li>{{ evento.companyEs }}</li>
    </ul>
  </div>
</template>
