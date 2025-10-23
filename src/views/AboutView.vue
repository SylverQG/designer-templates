<template>
  <div class="about-page">
    <div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16">
      <!-- NavBar -->
      <NavBar />
      <!-- End Navbar -->
      
      <!-- Page Title -->
      <div class="flex items-center py-10">
        <div class="w-full space-y-5 md:space-y-10 text-center">
          <h1 class="3xl:text-8xl 2xl:text-7xl xl:text-6xl lg:text-4xl md:text-3xl sm:text-3xl text-xl font-Eczar font-bold leading-tight text-gray-700">
            About Me
          </h1>
          <p class="text-gray-600 font-work_sans text-lg max-w-3xl mx-auto">
            Get to know more about my journey, skills, and passion for design
          </p>
        </div>
      </div>
    </div>

    <!-- About Me Detailed Section -->
    <div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 pb-20">
      <div class="max-w-6xl mx-auto">
        <div class="md:flex items-center gap-12 mb-20">
          <div class="md:w-2/5 mb-10 md:mb-0">
            <img class="rounded-2xl shadow-lg w-full" src="../assets/about-female.png" alt="About me" />
          </div>
          <div class="md:w-3/5">
            <h2 class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold mb-6">My Story</h2>
            <p class="font-work_sans text-gray-600 mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem nostrum ipsum fugit itaque cumque eius labore minima consequuntur et tempore ad iure nisi ea praesentium, optio minus. Laborum, sed? Unde.
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum est nemo, atque quia natus recusandae aliquam ad amet in labore eligendi corporis sapiente ipsam veritatis accusamus soluta reprehenderit vitae nulla.
            </p>
            <p class="font-work_sans text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis repudiandae placeat obcaecati corrupti maiores ab eius inventore eveniet ut nobis perferendis, quasi molestiae cupiditate temporibus architecto accusamus vitae quis error.
            </p>
          </div>
        </div>

        <!-- Skills Section -->
        <div class="mb-20">
          <h2 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide mb-10 text-center">My Skills</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-md">
              <h3 class="text-xl font-bold font-work_sans text-gray-700 mb-3">UI/UX Design</h3>
              <p class="font-work_sans text-gray-600">
                Creating intuitive and engaging user interfaces with a focus on usability and aesthetics.
              </p>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-md">
              <h3 class="text-xl font-bold font-work_sans text-gray-700 mb-3">Prototyping</h3>
              <p class="font-work_sans text-gray-600">
                Building interactive prototypes to test and validate design concepts before development.
              </p>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-md">
              <h3 class="text-xl font-bold font-work_sans text-gray-700 mb-3">User Research</h3>
              <p class="font-work_sans text-gray-600">
                Conducting user research to understand needs and behaviors for better design solutions.
              </p>
            </div>
          </div>
        </div>

        <!-- Education and Experience -->
        <div class="md:flex gap-12 mb-20">
          <div class="md:w-1/2 mb-10 md:mb-0">
            <h2 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide mb-10">Education</h2>
            <div class="space-y-6">
              <div class="border-l-4 border-[#ffddbf] pl-6 py-2">
                <h3 class="text-xl font-bold font-work_sans text-gray-700">Master </h3>
                <p class="font-work_sans text-gray-600">University - 2018</p>
              </div>
              <div class="border-l-4 border-[#ffddbf] pl-6 py-2">
                <h3 class="text-xl font-bold font-work_sans text-gray-700">Bachelor </h3>
                <p class="font-work_sans text-gray-600">College - 2016</p>
              </div>
            </div>
          </div>
          <div class="md:w-1/2">
            <h2 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide mb-10">Experience</h2>
            <div class="space-y-6">
              <div class="border-l-4 border-[#ffddbf] pl-6 py-2">
                <h3 class="text-xl font-bold font-work_sans text-gray-700">Tellor</h3>
                <p class="font-work_sans text-gray-600">Tech - 2020 to Present</p>
              </div>
              <div class="border-l-4 border-[#ffddbf] pl-6 py-2">
                <h3 class="text-xl font-bold font-work_sans text-gray-700">Programer</h3>
                <p class="font-work_sans text-gray-600">Creative Solutions - 2018 to 2020</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact CTA -->
        <div class="text-center bg-white rounded-2xl p-10 shadow-md">
          <h2 class="text-gray-700 md:text-4xl text-2xl font-Eczar mb-5 font-bold">
            Interested in working together?
          </h2>
          <p class="font-work_sans text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
            Feel free to reach out if you're looking for a designer who's passionate about creating amazing user experiences.
          </p>
          <button class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
            <a href="/#contact" v-smooth-scroll>Contact Me</a>
          </button>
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

/* .project-title {
  @apply text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold;
} */
</style>