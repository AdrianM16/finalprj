<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-dark text-white text-center py-5 hero-section">
      <div class="container">
        <h1 class="display-4 fw-bold">Welcome to Taekwondo Academy</h1>
        <p class="lead">
          Empowering students with discipline, strength, and confidence through Taekwondo training.
        </p>
        <a href="/services" class="btn btn-success btn-lg mt-3">Explore Our Programs</a>
      </div>
    </section>

    <!-- About Section -->
    <section class="container my-5">
      <div class="row align-items-center">
        <div class="col-md-6 mb-4">
          <img
            src="https://images.pexels.com/photos/704555/pexels-photo-704555.jpeg"
            class="img-fluid rounded shadow"
            alt="Taekwondo Training"
          />
        </div>
        <div class="col-md-6">
          <h2 class="text-success">Who We Are</h2>
          <p>
            At <strong>Taekwondo Academy</strong>, we are passionate about teaching the art of Taekwondo 
            to people of all ages. Whether you’re a beginner or an advanced athlete, our certified instructors 
            will help you develop martial arts skills, discipline, and confidence both on and off the mat.
          </p>
          <ul class="list-unstyled">
            <li>✔ Certified and experienced coaches</li>
            <li>✔ Programs for kids, teens, and adults</li>
            <li>✔ Focus on discipline, fitness, and self-defense</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="bg-light py-5">
      <div class="container text-center">
        <h2 class="text-success mb-4">Our Mission & Vision</h2>
        <p class="mb-3">
          Our mission is to build strong, confident, and disciplined individuals through 
          the practice of Taekwondo. We envision a community where people of all ages 
          can grow physically and mentally while embracing respect and perseverance.
        </p>
        <blockquote class="blockquote text-success">
          "A black belt is just a white belt who never gave up."
        </blockquote>
      </div>
    </section>

    <!-- Highlight Programs -->
    <section class="container my-5">
      <h2 class="text-center text-success mb-4">What We Offer</h2>
      <div class="row">
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm border-0">
            <img
              src="https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg"
              class="card-img-top"
              alt="Kids Program"
            />
            <div class="card-body">
              <h5 class="card-title text-success">Kids Program</h5>
              <p class="card-text">
                Fun, engaging classes designed to teach discipline, teamwork, and respect for children ages 5–12.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm border-0">
            <img
              src="https://images.pexels.com/photos/2908175/pexels-photo-2908175.jpeg"
              class="card-img-top"
              alt="Teens & Adults"
            />
            <div class="card-body">
              <h5 class="card-title text-success">Teens & Adults</h5>
              <p class="card-text">
                Build self-defense skills, improve physical fitness, and gain confidence through structured Taekwondo lessons.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm border-0">
            <img
              src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg"
              class="card-img-top"
              alt="Competition Training"
            />
            <div class="card-body">
              <h5 class="card-title text-success">Competition Training</h5>
              <p class="card-text">
                For athletes who want to compete in tournaments, we provide advanced sparring and forms training.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "HomePage",
};
</script>

<style scoped>
.hero-section {
  background: url("https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg") center/cover no-repeat;
  position: relative;
}
.hero-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
}
.hero-section .container {
  position: relative;
  z-index: 2;
}
.card-img-top {
  height: 200px;
  object-fit: cover;
}
</style>
