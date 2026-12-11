<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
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
                <li>
                  <RouterLink :to="{ name: 'ariketaApi' }" class="dropdown-item"
                    >Ariketa API
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa15' }" class="dropdown-item"
                    >Ariketa 15
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa16' }" class="dropdown-item"
                    >Ariketa 16
                  </RouterLink>
                </li>
                <li>
                  <RouterLink :to="{ name: 'ariketa17' }" class="dropdown-item"
                    >Ariketa 17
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
