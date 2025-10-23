<template>
	<div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 min-h-screen flex flex-col ">
		<!-- NavBar -->
		<NavBar />
		<!-- End Navbar -->

		<!-- Main Content Area -->
		<div class="flex items-center">
			<div class="w-11/12 space-y-5 md:space-y-10">
				<!-- Welcome Message -->
				<h3
					class="hello-button text-gray-700 w-fit md:py-3 md:px-5 py-1 px-2 rounded-lg 3xl:text-3xl 2xl:text-xl lg:text-xl md:text-md text-sm font-semibold font-work_sans">
					👋 Hakuna Matata !
				</h3>
				<!-- Title -->
				<h1
					class="eczar-font 3xl:text-8xl 2xl:text-7xl xl:text-6xl lg:text-4xl md:text-3xl sm:text-3xl text-xl  font-bold leading-tight text-gray-700">
					It's
					<a href="https://www.linkedin.com/" target="_blank" class="text-black hover:underline">
						ConjQi</a><br />
						Programmer and Tellor
				</h1>

				<!-- Button Area -->
				<div class="md:flex gap-1 md:gap-10">
					<button
						class="text-white bg-gray-800  border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold hidden md:block">
						<a href="#work" v-smooth-scroll>View My Work</a>
						<!-- View My Work -->
					</button>
					<button
						class="text-gray-800 border-4 border-gray-800  3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold mb-5 md:mb-0">
						<a href="#contact" v-smooth-scroll>Contact Me</a>
						<!-- Contact Me -->
					</button>
				</div>
			</div>

			<!-- Image Area -->
			<div class="w-8/12 flex justify-end">
				<img class="3xl:h-[800px] 2xl:h-[650px] xl:h-[550px] lg:h-[550px] md:h-[450px] sm:h-[350px]"
					src="@/assets/profile-female.png" alt="user image" />
			</div>
		</div>
	</div>

	<!-- Portfolio Section -->
	<div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20" id="work">
		<h3 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide my-5">My Recent Work</h3>
		<!-- Project Card 1 -->
		<div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md">
			<div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
				<h4
					class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
					Sheepify States</h4>
				<p class="font-work_sans pr-12">
					Designed some empty state screens in kawaii style for the popular
					sheepify app.Tailwind lets you conditionally apply utility classes in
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

		<!-- Project Card 2 -->
		<div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md flex-row-reverse">
			<div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
				<h4
					class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
					Medical App</h4>
				<p class="font-work_sans pr-12">
					Designed some empty state screens in kawaii style for the popular
					sheepify app.Tailwind lets you conditionally apply utility classes in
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

		<!-- Project Card 3 -->
		<div class="card bg-white rounded-2xl md:flex place-items-center my-20 shadow-md">
			<div class="space-y-5 py-8 px-8 md:py-16 md:px-20 md:w-1/2">
				<h4
					class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold item">
					Agricutural App</h4>
				<p class="font-work_sans pr-12">
					Designed some empty state screens in kawaii style for the popular
					sheepify app.Tailwind lets you conditionally apply utility classes in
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
					src="@/assets/project2.png" alt="project image" />
			</div>
		</div>
	</div>

	<!-- Client Testimonials Section -->
	<div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20"
		id="testimonial">
		<h3 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide my-5 text-center">Blog
		</h3>
		<div class="max-w-6xl mx-auto">
			<div class="md:flex gap-10">
				<!-- Blog Card 1 -->
				<div class="md:w-1/3 bg-white rounded-2xl p-8 mb-10 md:mb-0 shadow-md">
					<div class="mb-5">
						<h4 class="font-work_sans font-bold text-gray-700 text-lg mb-2">Design Systems</h4>
						<p class="font-work_sans text-gray-600 text-sm">June 15, 2023</p>
					</div>
					<p class="font-work_sans text-gray-600">
						Creating effective design systems that scale across teams and products while maintaining consistency and flexibility.
					</p>
					<button class="mt-4 text-orange-500 font-work_sans font-bold hover:underline">
						Read More
					</button>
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
		</div>
	</div>

	<!-- About Me Section -->
	<div class="banner-2 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20" id="about">
		<div class="max-w-6xl mx-auto">
			<div class="md:flex items-center gap-12">
				<div class="md:w-2/5 mb-10 md:mb-0">
					<img class="rounded-2xl shadow-lg w-full" src="@/assets/profile-female.png" alt="About me" />
				</div>
				<div class="md:w-3/5">
					<h2 class="project-title text-gray-700 text-3xl md:text-4xl font-work_sans tracking-wide font-bold mb-6">
						About Me</h2>
					<p class="font-work_sans text-gray-600 mb-4 leading-relaxed">
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Unde officia, delectus at odit nisi sapiente sed atque dolorem quod sit magnam quis iste veritatis in iure dolor reprehenderit. Voluptatibus, totam!
					</p>
					<p class="font-work_sans text-gray-600 mb-4 leading-relaxed">
						Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore optio aliquam, hic illum totam reiciendis facilis amet nam veritatis quos doloremque non commodi dolorum id explicabo aspernatur adipisci exercitationem quas?
					</p>
					<button
						class="text-gray-800 border-4 border-gray-800 3xl:text-xl 2xl:text-xl lg:text-xl md:text-xl text-xs py-2 px-4 lg:py-4 lg:px-8 rounded-2xl font-work_sans font-semibold">
						<a href="/me">Know More</a>
					</button>
				</div>
			</div>
		</div>
	</div>

	<!-- Contact Section -->
	<!-- <div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20"
		id="contact">
		<h3 class="heading3 md:text-5xl text-xl font-bold font-work_sans tracking-wide my-5 text-center">Get in Touch</h3>
		<div class="max-w-4xl mx-auto">
			<div class="bg-white rounded-2xl p-10 shadow-md">
				<form>
					<div class="md:flex gap-8 mb-6">
						<div class="md:w-1/2 mb-6 md:mb-0">
							<label class="block text-gray-700 font-work_sans font-bold mb-2" for="name">
								Name
							</label>
							<input
								class="shadow appearance-none border rounded-2xl w-full py-4 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
								id="name" type="text" placeholder="Enter your name">
						</div>
						<div class="md:w-1/2">
							<label class="block text-gray-700 font-work_sans font-bold mb-2" for="email">
								Email
							</label>
							<input
								class="shadow appearance-none border rounded-2xl w-full py-4 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
								id="email" type="email" placeholder="Enter your email">
						</div>
					</div>
					<div class="mb-6">
						<label class="block text-gray-700 font-work_sans font-bold mb-2" for="subject">
							Subject
						</label>
						<input
							class="shadow appearance-none border rounded-2xl w-full py-4 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
							id="subject" type="text" placeholder="Enter subject">
					</div>
					<div class="mb-6">
						<label class="block text-gray-700 font-work_sans font-bold mb-2" for="message">
							Message
						</label>
						<textarea
							class="shadow appearance-none border rounded-2xl w-full py-4 px-6 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-40"
							id="message" placeholder="Enter your message"></textarea>
					</div>
					<div class="text-center">
						<button
							class="text-white bg-gray-800 border-0 py-4 px-10 rounded-2xl font-work_sans font-bold text-lg hover:bg-gray-700 transition duration-300"
							type="button">
							Send Message
						</button>
					</div>
				</form>
			</div>
		</div>
	</div> -->

	<div class="banner-1 px-5 pt-5 md:pt-10 3xl:px-36 2xl:px-36 xl:px-28 lg:px-24 md:px-16 space-y-10 pb-20 flex h-full items-center">
		<div class="w-8/12 p-12">
			<h2 class="text-gray-700 md:text-6xl text-2xl eczar-font mb-5 font-bold">
				Let’s work together and make everything super cute and super useful.
			</h2>
			<a class="underline text-2xl text-blue-600 font-work_sans">📧 hire@author.com</a>
		</div>
		<div class="w-5/12 pr-28">
			<div class="flex flex-wrap justify-end gap-2">
				<!-- 社交媒体按钮 -->
				<button class="bg-gray-700 p-2 font-semibold text-white inline-flex items-center space-x-2 rounded">
					<svg class="w-4 h-4 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:h-10 xl:w-10 fill-current" role="img"
						xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
						<path
							d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
					</svg>
				</button>

				<button class="bg-gray-700 p-2 font-semibold text-white inline-flex items-center space-x-2 rounded">
					<svg class="w-4 h-4 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:h-10 xl:w-10 fill-current" role="img"
						xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
						<path
							d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
					</svg>
				</button>

				<button class="bg-gray-700 p-2 font-semibold text-white inline-flex items-center space-x-2 rounded">
					<svg class="w-4 h-4 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:h-10 xl:w-10 fill-current" role="img"
						viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
					</svg>
				</button>

				<button class="bg-gray-700 p-2 font-semibold text-white inline-flex items-center space-x-2 rounded">
					<svg class="w-4 h-4 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:h-10 xl:w-10 fill-current" role="img"
						viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
					</svg>
				</button>

				<button class="bg-gray-700 p-2 font-semibold text-white inline-flex items-center space-x-2 rounded">
					<svg class="w-4 h-4 md:w-10 md:h-10 lg:w-10 lg:h-10 xl:h-10 xl:w-10 fill-current" role="img"
						viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
						<g>
							<path
								d="M218.123122,218.127392 L180.191928,218.127392 L180.191928,158.724263 C180.191928,144.559023 179.939053,126.323993 160.463756,126.323993 C140.707926,126.323993 137.685284,141.757585 137.685284,157.692986 L137.685284,218.123441 L99.7540894,218.123441 L99.7540894,95.9665207 L136.168036,95.9665207 L136.168036,112.660562 L136.677736,112.660562 C144.102746,99.9650027 157.908637,92.3824528 172.605689,92.9280076 C211.050535,92.9280076 218.138927,118.216023 218.138927,151.114151 L218.123122,218.127392 Z M56.9550587,79.2685282 C44.7981969,79.2707099 34.9413443,69.4171797 34.9391618,57.260052 C34.93698,45.1029244 44.7902948,35.2458562 56.9471566,35.2436736 C69.1040185,35.2414916 78.9608713,45.0950217 78.963054,57.2521493 C78.9641017,63.090208 76.6459976,68.6895714 72.5186979,72.8184433 C68.3913982,76.9473153 62.7929898,79.26748 56.9550587,79.2685282 M75.9206558,218.127392 L37.94995,218.127392 L37.94995,95.9665207 L75.9206558,95.9665207 L75.9206558,218.127392 Z M237.033403,0.0182577091 L18.8895249,0.0182577091 C8.57959469,-0.0980923971 0.124827038,8.16056231 -0.001,18.4706066 L-0.001,237.524091 C0.120519052,247.839103 8.57460631,256.105934 18.8895249,255.9977 L237.033403,255.9977 C247.368728,256.125818 255.855922,247.859464 255.999,237.524091 L255.999,18.4548016 C255.851624,8.12438979 247.363742,-0.133792868 237.033403,0.000790807055">
							</path>
						</g>
					</svg>
				</button>
			</div>
		</div>
	</div>


	<!-- Footer Section -->
	<Footer />
</template>

<script>
import { RouterLink } from 'vue-router';
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue';
export default {
  name: 'AboutView',
  components: {
    RouterLink,
    NavBar,
	Footer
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

.hello-button {
	background-color: #ffddbf;
}

.project-title {
	color: #403930;
}
</style>