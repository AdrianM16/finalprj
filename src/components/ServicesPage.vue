<template>
  <div class="container my-5">
    <h1 class="text-center mb-4 text-success">Our Services</h1>
    <p class="text-center text-muted mb-5">
      We offer a range of Taekwondo training programs designed to help students of all ages and skill levels achieve their goals.  
    </p>

    <div class="row">
      <!-- Beginner Training -->
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg"
            class="card-img-top"
            alt="Beginner Training"
          />
          <div class="card-body">
            <h4 class="card-title text-success">Beginner Training</h4>
            <p class="card-text">
              Perfect for newcomers! Learn the fundamentals of Taekwondo, including basic stances, kicks, and discipline.
            </p>
          </div>
        </div>
      </div>

      <!-- Advanced Classes -->
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="https://images.pexels.com/photos/704555/pexels-photo-704555.jpeg"
            class="card-img-top"
            alt="Advanced Classes"
          />
          <div class="card-body">
            <h4 class="card-title text-success">Advanced Classes</h4>
            <p class="card-text">
              Take your skills to the next level with advanced sparring techniques, forms, and tournament preparation.
            </p>
          </div>
        </div>
      </div>

      <!-- Kids & Youth -->
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg"
            class="card-img-top"
            alt="Kids and Youth Program"
          />
          <div class="card-body">
            <h4 class="card-title text-success">Kids & Youth Program</h4>
            <p class="card-text">
              A fun and engaging program that builds confidence, discipline, and respect in young students.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="row">
      <!-- Self-Defense -->
      <div class="col-md-6 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="https://images.pexels.com/photos/2908175/pexels-photo-2908175.jpeg"
            class="card-img-top"
            alt="Self Defense"
          />
          <div class="card-body">
            <h4 class="card-title text-success">Self-Defense Training</h4>
            <p class="card-text">
              Learn effective self-defense techniques for real-world situations while developing awareness and confidence.
            </p>
          </div>
        </div>
      </div>

      <!-- Fitness & Conditioning -->
      <div class="col-md-6 mb-4">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg"
            class="card-img-top"
            alt="Fitness and Conditioning"
          />
          <div class="card-body">
            <h4 class="card-title text-success">Fitness & Conditioning</h4>
            <p class="card-text">
              Improve your stamina, flexibility, and strength through structured Taekwondo drills and cardio exercises.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ServicesPage",
};
</script>

<style scoped>
.card-img-top {
  height: 200px;
  object-fit: cover;
}
</style>
