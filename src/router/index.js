import { createRouter, createWebHistory } from 'vue-router'

// import appVue from '../App.vue'
import aboutComponent from '../konponenteak/aboutComponent.vue'
import infoComponent from '../konponenteak/infoComponent.vue'
import ariketakView from '../view/ariketakView.vue'
import HomeComponent from '@/konponenteak/homeComponent.vue'
import AriketaC3 from '@/view/ariketa3/ariketaC3.vue'
import AriketaC4 from '@/view/ariketa4/ariketaC4.vue'
import AriketaC5 from '@/view/ariketa5/ariketaC5.vue'
import AriketaC8 from '@/view/ariketa8/ariketaC8.vue'
import AriketaC10 from '@/view/ariketa10/ariketaC10.vue'
import AriketaC11 from '@/view/ariketa11/ariketaC11.vue'
import Aita1 from '@/view/ariketa12/componentesPadres/aita1.vue'
import Aita2 from '@/view/ariketa12/componentesPadres/aita2.vue'
import ariketaApi from '@/view/ariketaAPI/principal.vue'
import ariketaApiEvents from '@/view/ariketaAPI/componentes/eventsView.vue'
import ariketaApiEventInfo from '@/view/ariketaAPI/componentes/eventInfoView.vue'
import Ariketa15 from '@/view/ariketa15/ariketa15.vue'
import Ariketa16 from '@/view/ariketa16/ariketa16.vue'
import Ariketa17 from '@/view/ariketa17/ariketa17.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeComponent,
  },
  {
    path: '/about',
    name: 'about',
    component: aboutComponent,
  },
  {
    path: '/info',
    name: 'info',
    component: infoComponent,
  },

  {
    path: '/ariketak',
    component: ariketakView,
    name: 'ariketak',
    children: [
      {
        path: 'ariketa3',
        name: 'ariketa3',
        component: AriketaC3,
      },
      {
        path: 'ariketa4',
        name: 'ariketa4',
        component: AriketaC4,
      },
      {
        path: 'ariketa5',
        name: 'ariketa5',
        component: AriketaC5,
      },
      {
        path: 'ariketa8',
        name: 'ariketa8',
        component: AriketaC8,
      },
      {
        path: 'ariketa10',
        name: 'ariketa10',
        component: AriketaC10,
      },
      {
        path: 'ariketa11',
        name: 'ariketa11',
        component: AriketaC11,
      },
      {
        path: 'ariketa12a',
        name: 'ariketa12a',
        component: Aita1,
      },
      {
        path: 'ariketa12b',
        name: 'ariketa12b',
        component: Aita2,
      },
      {
        path: 'ariketaApi',
        name: 'ariketaApi',
        component: ariketaApi,
        children: [
          {
            path: 'eventos',
            name: 'eventos',
            component: ariketaApiEvents,
          },
          {
            path: 'eventos/:id',
            name: 'eventosId',
            component: ariketaApiEventInfo,
          },
        ],
      },
      {
        path: 'ariketa15',
        name: 'ariketa15',
        component: Ariketa15,
      },
      {
        path: 'ariketa16',
        name: 'ariketa16',
        component: Ariketa16,
      },
      {
        path: 'ariketa17',
        name: 'ariketa17',
        component: Ariketa17,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
