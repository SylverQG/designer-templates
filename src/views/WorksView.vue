<template>
    <div class="works-page">
        <!-- Page title section -->
        <div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16">
            <!-- NavBar -->
            <NavBar />
            <!-- End Navbar -->

            <!-- Page title -->
            <div class="flex items-center py-10">
                <div class="w-full space-y-5 md:space-y-10 text-center">
                    <h1
                        class="3xl:text-8xl 2xl:text-7xl xl:text-6xl lg:text-4xl md:text-3xl sm:text-3xl text-xl font-Eczar font-bold leading-tight text-gray-700">
                        My Works
                    </h1>
                    <p class="text-gray-600 font-work_sans text-lg max-w-3xl mx-auto">
                        Explore my design projects and creative works
                    </p>
                </div>
            </div>
        </div>

        <!-- Portfolio display area -->
        <div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20">
            <div class="max-w-6xl mx-auto">
                <!-- Project card 1 -->
                <div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md">
                    <div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
                        <h4
                            class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
                            Sheepify States</h4>
                        <p class="font-work_sans pr-12">
                            Designed some empty state screens in kawaii style for the popular
                            sheepify app. Tailwind lets you conditionally apply utility classes in
                            different states using variant modifiers. For example, the
                            hover:font-bold class below will only apply when the user hovers over the
                            button.
                        </p>
                        <RouterLink to="/works/1">
                            <button
                                class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
                                Case Study
                            </button>
                        </RouterLink>
                    </div>
                    <div class="md:w-1/2 flex justify-center">
                        <img class="rounded-r-2xl 3xl:h-[500px] 2xl:h-[400px] xl:h-[350px] lg:h-[350px] md:h-[300px]"
                            src="@/assets/project1.png" alt="project image" />
                    </div>
                </div>

                <!-- Project card 2 -->
                <div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md flex-row-reverse">
                    <div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
                        <h4
                            class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
                            Medical App</h4>
                        <p class="font-work_sans pr-12">
                            Designed some empty state screens in kawaii style for the popular
                            sheepify app. Tailwind lets you conditionally apply utility classes in
                            different states using variant modifiers. For example, the
                            hover:font-bold class below will only apply when the user hovers over the
                            button.
                        </p>
                        <button
                            class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
                            Case Study
                        </button>
                    </div>
                    <div class="md:w-1/2 flex justify-center">
                        <img class="rounded-l-2xl 3xl:h-[500px] 2xl:h-[400px] xl:h-[350px] lg:h-[350px] md:h-[300px]"
                            src="@/assets/project2.png" alt="project image" />
                    </div>
                </div>

                <!-- Project card 3 -->
                <div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md">
                    <div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
                        <h4
                            class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
                            Agricutural App</h4>
                        <p class="font-work_sans pr-12">
                            Designed some empty state screens in kawaii style for the popular
                            sheepify app. Tailwind lets you conditionally apply utility classes in
                            different states using variant modifiers. For example, the
                            hover:font-bold class below will only apply when the user hovers over the
                            button.
                        </p>
                        <button
                            class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
                            Case Study
                        </button>
                    </div>
                    <div class="md:w-1/2 flex justify-center">
                        <img class="rounded-r-2xl 3xl:h-[500px] 2xl:h-[400px] xl:h-[350px] lg:h-[350px] md:h-[300px]"
                            src="@/assets/project1.png" alt="project image" />
                    </div>
                </div>

                <!-- Project card 4 -->
                <div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md flex-row-reverse">
                    <div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
                        <h4
                            class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
                            E-commerce Dashboard</h4>
                        <p class="font-work_sans pr-12">
                            Created a comprehensive dashboard for an e-commerce platform with focus on
                            data visualization and user experience. Implemented responsive design to
                            work across all device sizes.
                        </p>
                        <button
                            class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
                            Case Study
                        </button>
                    </div>
                    <div class="md:w-1/2 flex justify-center">
                        <img class="rounded-l-2xl 3xl:h-[500px] 2xl:h-[400px] xl:h-[350px] lg:h-[350px] md:h-[300px]"
                            src="@/assets/project2.png" alt="project image" />
                    </div>
                </div>

                <!-- Project card 5 -->
                <div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md">
                    <div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
                        <h4
                            class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
                            Travel App</h4>
                        <p class="font-work_sans pr-12">
                            Designed a travel application focused on creating personalized itineraries
                            for users. Implemented a clean and intuitive interface with focus on
                            beautiful imagery and smooth interactions.
                        </p>
                        <button
                            class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
                            Case Study
                        </button>
                    </div>
                    <div class="md:w-1/2 flex justify-center">
                        <img class="rounded-r-2xl 3xl:h-[500px] 2xl:h-[400px] xl:h-[350px] lg:h-[350px] md:h-[300px]"
                            src="@/assets/project1.png" alt="project image" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { RouterLink } from 'vue-router';
import NavBar from '../components/NavBar.vue'
export default {
  name: 'AboutView',
  components: {
    RouterLink,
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

.project-title {
    color: #403930;
}
</style>