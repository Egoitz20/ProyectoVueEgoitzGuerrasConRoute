<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <RouterLink :to="{ name: 'home' }" class="nav-link active" aria-current="page"
                >Home
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink :to="{ name: 'info' }" class="nav-link active" aria-current="page"
                >Info
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink :to="{ name: 'about' }" class="nav-link active" aria-current="page"
                >About
              </RouterLink>
            </li>

            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Ariketak
              </a>
              <ul class="dropdown-menu">
                <li>
                  <RouterLink :to="{ name: 'ariketa3' }" class="dropdown-item"
                    >Ariketa3
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa4' }" class="dropdown-item"
                    >Ariketa4
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa5' }" class="dropdown-item"
                    >Ariketa5
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa8' }" class="dropdown-item"
                    >Ariketa8
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa10' }" class="dropdown-item"
                    >Ariketa10
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa11' }" class="dropdown-item"
                    >Ariketa11
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa12a' }" class="dropdown-item"
                    >Ariketa12a
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa12b' }" class="dropdown-item"
                    >Ariketa12b
                  </RouterLink>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped></style>
