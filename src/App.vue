<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div class="container d-flex justify-content-between">
        <!-- Brand / Logo on the far left -->
        <router-link class="navbar-brand fw-bold" to="/">Taekwondo Academy</router-link>

        <!-- Toggler for mobile -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
          aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navbar links -->
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul class="navbar-nav w-100 justify-content-lg-end justify-content-center text-center">
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/') }" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/blog') }" to="/blog">Blog</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/services') }" to="/services">Services</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/gallery') }" to="/gallery">Gallery</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/about') }" to="/about">About</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3" :class="{ active: isActive('/contact') }" to="/contact">Contact</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  methods: {
    isActive(route) {
      return this.$route.path === route;
    },
  },
};
</script>

<style scoped>
.navbar-nav .nav-link {
  font-weight: 500;
  margin-left: 0.5rem;
  margin-right: 0.5rem;
  transition: color 0.3s;
}

.navbar-nav .nav-link:hover {
  color: #28a745; /* hover color */
}

.navbar-nav .active {
  color: #28a745 !important; /* active link color */
}

.navbar-brand {
  font-size: 1.5rem;
  letter-spacing: 1px;
}

/* Center navbar links on mobile when collapsed */
@media (max-width: 991px) {
  .navbar-nav {
    flex-direction: column;
    align-items: center;
  }

  .nav-item {
    margin: 0.5rem 0;
  }
}
</style>
