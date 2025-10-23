<template>
	<router-view />
	
	<!-- Back to top button -->
	<button v-if="showBackToTop" @click="backToTop" class="back-to-top" aria-label="Back to top">
		<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
		</svg>
	</button>
</template>
<script>
import { RouterLink, RouterView } from 'vue-router';

// Vue component script section
export default {
  // Component data
  data() {
    return {
      // Control mobile menu display status
      showMenu: false,
      // Control back to top button display status
      showBackToTop: false,
    }
  },
  mounted() {
    // Add scroll event listener
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeUnmount() {
    // Remove scroll event listener
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    // Handle scroll event
    handleScroll() {
      // Show back to top button when scrolled more than 300px
      this.showBackToTop = window.scrollY > 300;
    },
    // Back to top functionality
    backToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }
}
</script>

<style></style>