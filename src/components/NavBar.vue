<template>
    <nav class="container px-6 mx-auto md:flex md:justify-between md:items-center sticky top-0 bg-[#ffeed9] z-50">
        <div class="flex items-center justify-between">
            <!-- Logo/头像区域 -->
            <div class="relative w-16 h-16">
                <img class="rounded-full border border-gray-100 shadow-sm object-cover object-center"
                    src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=512&h=512&q=80"
                    alt="user image" />
            </div>
            <!-- Mobile menu button -->
            <div @click="showMenu = !showMenu" class="flex md:hidden">
                <button type="button"
                    class="text-gray-800 hover:text-gray-400 focus:outline-none focus:text-gray-400">
                    <svg viewBox="0 0 24 24" class="w-6 h-6 fill-current">
                        <path fill-rule="evenodd"
                            d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z">
                        </path>
                    </svg>
                </button>
            </div>
        </div>
        <!-- Mobile Menu open: "block", Menu closed: "hidden" -->
        <ul :class="showMenu ? 'flex' : 'hidden'"
            class="flex-col items-end mt-8 space-y-4 md:flex md:space-y-0 md:flex-row md:items-center md:space-x-10 md:mt-0">
            <li
                class="menu-button 3xl:text-2xl 2xl:text-2xl xl:text-xl lg:text-xl md:text-xl font-bold font-work_sans hover:text-black">
                <a href="/">Home</a></li>
            <li
                class="menu-button 3xl:text-2xl 2xl:text-2xl xl:text-xl lg:text-xl md:text-xl font-bold font-work_sans hover:text-black">
                <RouterLink to="/works" v-smooth-scroll>Works</RouterLink>
            </li>
            <li
                class="menu-button 3xl:text-2xl 2xl:text-2xl xl:text-xl lg:text-xl md:text-xl font-bold font-work_sans hover:text-black;">
                <RouterLink to="/blogs" v-smooth-scroll>Blogs</RouterLink>
            </li>				
            <li
                class="menu-button 3xl:text-2xl 2xl:text-2xl xl:text-xl lg:text-xl md:text-xl font-bold font-work_sans hover:text-black">
                <RouterLink to="/me" v-smooth-scroll>About</RouterLink>
            </li>
            
        </ul>
    </nav>
</template>

<script>
export default {
	data() {
		return {
			showMenu: false
		}
	}
}
</script>