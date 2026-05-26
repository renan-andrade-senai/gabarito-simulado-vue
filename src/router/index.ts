import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import OrdensPage from '../pages/OrdensPage.vue'
import NovaOrdemPage from '../pages/NovaOrdemPage.vue'
import DetalhesOrdemPage from '../pages/DetalhesOrdemPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',            
      component: HomePage
    },
    { path: '/ordens',
      component: OrdensPage
    },
    { path: '/ordens/nova',
      component: NovaOrdemPage
    },
    // :id é um parâmetro dinâmico acessível via route.params.id
    { path: '/ordens/:id',
      component: DetalhesOrdemPage
    }
  ]
})

export default router