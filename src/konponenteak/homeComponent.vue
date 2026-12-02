<template>
  <h1>Esta es la home del proyecto</h1>

  <h2>Ejemplo bootstrap de Grid</h2>
  <br />
  <h3>Básico</h3>
  <div class="container text-center">
    <div class="row">
      <div class="col">Column1</div>
      <div class="col">Column2</div>
      <div class="col">Column3</div>
    </div>
  </div>

  <br />
<h3>Igualdad de Ancho</h3>
  <div class="container text-center">
    <div class="row">
      <div class="col">1 of 2</div>
      <div class="col">2 of 2</div>
    </div>
    <div class="row">
      <div class="col">1 of 3</div>
      <div class="col">2 of 3</div>
      <div class="col">3 of 3</div>
    </div>
  </div>
</template>

<style scoped>

.container .row .col {
  border: 1px solid black;
}


</style>
