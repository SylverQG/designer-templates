<template>
  <div class="work-detail-page">
    <!-- Page Title Section -->
    <div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16">
      <!-- NavBar -->
      <NavBar />
      <!-- End Navbar -->

      <!-- Page Title -->
      <div class="flex items-center py-10">
        <div class="w-full space-y-5 md:space-y-10 text-center">
          <h1
            class="3xl:text-8xl 2xl:text-7xl xl:text-6xl lg:text-4xl md:text-3xl sm:text-3xl text-xl font-Eczar font-bold leading-tight text-gray-700">
            Work Detail
          </h1>
          <p class="text-gray-600 font-work_sans text-lg max-w-3xl mx-auto">
            Explore the details of this creative project
          </p>
        </div>
      </div>
    </div>

    <div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 pb-20">
      <div class="max-w-6xl mx-auto">
        <div class="work-detail-view bg-white rounded-2xl p-8 md:p-12 shadow-md">
          <!-- Project Header -->
          <div class="work-header mb-10 pb-6 border-b border-gray-200">
            <h1 class="work-title text-3xl md:text-4xl font-bold text-gray-800 mb-4">{{ work.title }}</h1>
            <div class="work-meta flex flex-wrap items-center gap-4 text-gray-600">
              <span class="client">Client: {{ work.client }}</span>
              <span class="date">Date: {{ formatDate(work.date) }}</span>
              <div class="tags flex flex-wrap gap-2">
                <span 
                  v-for="tag in work.tags" 
                  :key="tag" 
                  class="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>

          <!-- Project Overview -->
          <div class="work-overview mb-12">
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Project Overview</h2>
            <p class="text-gray-600 leading-relaxed">{{ work.overview }}</p>
          </div>

          <!-- Project Gallery -->
          <div class="work-gallery mb-12">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div class="rounded-xl overflow-hidden shadow-lg">
                <img :src="project1" alt="Project image" class="w-full h-auto object-cover">
              </div>
              <div class="rounded-xl overflow-hidden shadow-lg">
                <img :src="project1" alt="Project image" class="w-full h-auto object-cover">
              </div>
            </div>

          </div>

          <!-- Project Details -->
          <div class="work-details mb-12">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Project Details</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 class="text-xl font-bold text-gray-700 mb-3">The Challenge</h3>
                <p class="text-gray-600 mb-4">{{ work.challenge }}</p>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-700 mb-3">The Solution</h3>
                <p class="text-gray-600 mb-4">{{ work.solution }}</p>
              </div>
            </div>
          </div>

          <!-- Project Results -->
          <div class="work-results mb-12">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Results</h2>
            <div class="bg-orange-50 rounded-xl p-6 mb-6">
              <p class="text-gray-700 italic">"{{ work.testimonial }}"</p>
              <p class="text-gray-700 font-bold mt-3">- {{ work.testimonialAuthor }}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div class="text-3xl font-bold text-orange-500 mb-2">{{ work.result1.value }}</div>
                <div class="text-gray-600">{{ work.result1.label }}</div>
              </div>
              <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div class="text-3xl font-bold text-orange-500 mb-2">{{ work.result2.value }}</div>
                <div class="text-gray-600">{{ work.result2.label }}</div>
              </div>
              <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div class="text-3xl font-bold text-orange-500 mb-2">{{ work.result3.value }}</div>
                <div class="text-gray-600">{{ work.result3.label }}</div>
              </div>
            </div>
          </div>

          <!-- Project Footer -->
          <div class="work-footer mt-12 pt-8 border-t border-gray-200">
            <div class="actions flex flex-wrap gap-4 mb-10">
              <button 
                @click="likeWork" 
                :disabled="liking"
                class="flex items-center gap-2 px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                :class="{ 'opacity-75 cursor-not-allowed': liking }"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{{ work.likes }} Likes</span>
              </button>
              <button 
                @click="shareWork"
                class="flex items-center gap-2 px-5 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-4.94-2.47a3 3 0 10-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from '../components/NavBar.vue'
import project1 from '@/assets/project1.png'
import project2 from '@/assets/project2.png'

const work = ref({
  id: 1,
  title: 'E-commerce Dashboard Redesign',
  client: 'TechShop Inc.',
  date: '2023-07-20',
  tags: ['UI/UX', 'Dashboard', 'E-commerce'],
  overview: 'Redesigned the admin dashboard for a major e-commerce platform to improve usability and data visualization. The project focused on creating a more intuitive interface that would help merchants make better business decisions.',
  challenge: 'The existing dashboard was cluttered and difficult to navigate, leading to confusion among users. Key metrics were hard to find, and the overall user experience was subpar, resulting in decreased productivity for merchants.',
  solution: 'We conducted user research to understand pain points and then restructured the information architecture. We implemented a clean, modern design with improved data visualization and streamlined workflows. The new design focused on putting the most important information front and center.',
  testimonial: 'The redesign has significantly improved our team\'s productivity. The new dashboard is intuitive and makes it easy to access the metrics that matter most to our business.',
  testimonialAuthor: 'Sarah Johnson, Product Manager at TechShop',
  result1: { value: '45%', label: 'Increase in User Efficiency' },
  result2: { value: '32%', label: 'Reduction in Support Tickets' },
  result3: { value: '28%', label: 'Improvement in Task Completion' },
  likes: 42
})

const liking = ref(false)

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-US', options)
}

const likeWork = () => {
  liking.value = true
  // Simulate API call
  setTimeout(() => {
    work.value.likes++
    liking.value = false
  }, 500)
}

const shareWork = () => {
  alert('Share functionality coming soon!')
}

</script>

<style scoped>
/* Inherited from main.css styles */
.banner-1 {
  background-color: #ffeed9;
}

.banner-2 {
  background-color: #ffddbf;
}

.menu-button {
  color: #594f43;
}

.heading3 {
  color: #403930;
}

.work-detail-view {
  background: #fff;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}
</style>