<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <h2>API-ren emaitza</h2>
  <h3>Welcome to app</h3>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <RouterLink :to="{ name: 'ariketaApi' }" class="nav-link active" aria-current="page"
                >Inicio</RouterLink
              >
            </li>
            <li class="nav-item">
              <RouterLink :to="{ name: 'eventos' }" class="nav-link active" aria-current="page"
                >Eventos</RouterLink
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <h4>Emaitzak:</h4>

  <main>
    <RouterView />
  </main>
</template>
