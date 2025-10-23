<template>
    <div class="testimonials-page">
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
                        Blog
                    </h1>
                    <p class="text-gray-600 font-work_sans text-lg max-w-3xl mx-auto">
                        Explore my latest articles and thoughts on design, technology and creativity
                    </p>
                </div>
            </div>
        </div>

        <!-- Blog Posts Area -->
        <div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20">
            <div class="max-w-6xl mx-auto">
                <div class="md:flex gap-10 mb-10">
                    <!-- Blog Card 1 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 mb-10 md:mb-0 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Design Systems</h4>
                            <p class="font-work_sans text-gray-600 text-sm">June 15, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Creating effective design systems that scale across teams and products while maintaining consistency and flexibility.
                        </p>
                        <router-link to="/blogs/1">
                            <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                                Read More
                            </button>
                        </router-link>
                    </div>

                    <!-- Blog Card 2 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 mb-10 md:mb-0 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">UI/UX Trends 2023</h4>
                            <p class="font-work_sans text-gray-600 text-sm">May 28, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Exploring the latest trends in user interface and user experience design that are shaping the digital landscape.
                        </p>
                        <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                            Read More
                        </button>
                    </div>

                    <!-- Blog Card 3 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Responsive Design</h4>
                            <p class="font-work_sans text-gray-600 text-sm">April 12, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Best practices for creating websites that work seamlessly across all devices and screen sizes in 2023.
                        </p>
                        <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                            Read More
                        </button>
                    </div>
                </div>

                <div class="md:flex gap-10">
                    <!-- Blog Card 4 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 mb-10 md:mb-0 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Color Theory</h4>
                            <p class="font-work_sans text-gray-600 text-sm">March 30, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Understanding how color influences user behavior and emotions in digital products and interfaces.
                        </p>
                        <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                            Read More
                        </button>
                    </div>

                    <!-- Blog Card 5 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 mb-10 md:mb-0 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Accessibility</h4>
                            <p class="font-work_sans text-gray-600 text-sm">February 18, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Making digital products inclusive for all users by implementing proper accessibility standards and practices.
                        </p>
                        <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                            Read More
                        </button>
                    </div>

                    <!-- Blog Card 6 -->
                    <div class="md:w-1/3 bg-white rounded-2xl p-8 shadow-md">
                        <div class="mb-5">
                            <h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Prototyping</h4>
                            <p class="font-work_sans text-gray-600 text-sm">January 5, 2023</p>
                        </div>
                        <p class="font-work_sans text-gray-600">
                            Effective prototyping techniques that help validate ideas quickly and gather meaningful user feedback.
                        </p>
                        <button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
                            Read More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import NavBar from '../components/NavBar.vue'
export default {
  name: 'TestimonialsView',
  components: {
    NavBar
  },
  data() {
    return {
      showMenu: false
    }
  }
}
</script>

<style scoped>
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
</style>