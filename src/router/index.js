import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/components/HomePage.vue'
import BlogPage from '@/components/BlogPage.vue'
import GalleryPage from '@/components/GalleryPage.vue'
import AboutPage from '@/components/AboutPage.vue'
import ContactPage from '@/components/ContactPage.vue'
import ServicesPage from '@/components/ServicesPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/blog', name: 'blog', component: BlogPage },
  { path: '/gallery', name: 'gallery', component: GalleryPage },
  { path: '/about', name: 'about', component: AboutPage },
  { path: '/contact', name: 'contact', component: ContactPage },
  { path: '/services', name: 'services', component: ServicesPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
