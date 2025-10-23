import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import WorksView from '@/views/WorksView.vue'
import BlogsView from '@/views/BlogsView.vue'
import BlogDetailView from '@/views/BlogDetailView.vue'
import WorkDetailView from '@/views/WorkDetailView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'home',
    //   component: HomeView,
    // },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/works',
      name: 'works',
      component: WorksView,
    },
    {
      path: '/blogs',
      name: 'blogs',
      component: BlogsView,
    },
    {
      path: '/me',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/blogs/:id',
      name: 'blog-detail',
      component: BlogDetailView,
    },
    {
      path: '/works/:id',
      name: 'work-detail',
      component: WorkDetailView,
    },
  ],
})

export default router
