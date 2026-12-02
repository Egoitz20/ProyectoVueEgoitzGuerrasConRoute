<script setup>
import { ref } from 'vue'

const nombre = ref('')
const errorNombre = ref(false)
const edad = ref(null)
const errorEdad = ref(false)
const pais = ref('')

function enviar() {
  errorNombre.value = nombre.value === ''
  // isNaN ("is Not a Number") comprueba si el valor no es un número válido (junto con null)
  errorEdad.value = edad.value === null || isNaN(edad.value)
  if (errorNombre.value || errorEdad.value) {
    return
  }
  console.log('Formulario correcto')
}
</script>
<template>
  <!-- @submit escucha el envío del formulario y .prevent evita que la página se recargue, llamando a enviar() -->
  <form @submit.prevent="enviar">
    <div>
      <div>
        <label>
          Nombre:
          <!-- v-model enlaza el input con la variable reactiva; .trim elimina espacios al principio y al final -->
          <input v-model.trim="nombre" />
        </label>
        <span v-if="errorNombre" class="error"> El nombre es obligatorio. </span>
      </div>

      <div>
        <label>
          Edad:
          <!-- v-model.number enlaza el input con edad y convierte el valor introducido a tipo Number -->
          <input v-model.number="edad" type="number" />
        </label>
        <span v-if="errorEdad" class="error"> La edad es obligatoria. </span>
      </div>

      <div>
        <label>
          País:
          <!-- v-model enlaza el select con pais guardando el value de la opción elegida -->
          <select v-model="pais">
            <option value="es">España</option>
            <option value="fr">Francia</option>
            <option value="pt">Portugal</option>
          </select>
        </label>
      </div>
    </div>

    <button type="submit">Enviar</button>
  </form>

  <p v-if="nombre">Hola, {{ nombre }}</p>
  <p v-if="pais">País seleccionado: {{ pais }}</p>
  <p v-if="edad">Edad: {{ edad }}</p>
</template>
<style scoped>
.error {
  color: red;
}
</style>
