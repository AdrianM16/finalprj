<template>
  <div class="container my-5">
    <h1 class="text-center text-warning mb-4">About Our Academy</h1>
    <p class="lead text-center mb-5">
      More than just martial arts — we build character, confidence, and champions.
    </p>

    <!-- History Section -->
    <section class="my-5 text-center">
      <h2 class="text-success mb-3">Our History</h2>
      <p class="mx-auto" style="max-width: 800px;">
        Founded in 2010, Taekwondo Academy has trained hundreds of students in the art of
        self-defense and discipline. We are proud members of the Philippine Taekwondo Association,
        continuously participating in national and international competitions.
      </p>
      <img 
        src="https://images.pexels.com/photos/8849776/pexels-photo-8849776.jpeg?auto=compress&cs=tinysrgb&w=800" 
        alt="Taekwondo History" 
        class="img-fluid rounded shadow-sm mt-3 mx-auto d-block"
      />
    </section>

    <!-- Instructors Section -->
    <section class="my-5">
      <h2 class="text-success mb-4 text-center">Meet Our Instructors</h2>
      <div class="row g-4 justify-content-center">
        <div class="col-md-6 col-lg-4" v-for="instructor in instructors" :key="instructor.name">
          <div class="card h-100 text-center shadow-sm instructor-card">
            <img :src="instructor.image" class="card-img-top" :alt="instructor.name" />
            <div class="card-body">
              <h5 class="card-title text-warning">{{ instructor.name }}</h5>
              <p class="card-text text-muted">{{ instructor.title }}</p>
              <p class="card-text">{{ instructor.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="my-5 text-center">
      <h2 class="text-success mb-4">Our Core Values</h2>
      <div class="row g-4 justify-content-center">
        <div class="col-6 col-md-3" v-for="value in values" :key="value.name">
          <div class="value-card p-3 shadow-sm rounded bg-light h-100 text-center">
            <div class="value-icon mb-2">
              <i :class="value.icon" style="font-size: 2rem; color: #28a745;"></i>
            </div>
            <h5 class="text-success">{{ value.name }}</h5>
            <p class="text-muted small">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "AboutPage",
  data() {
    return {
      instructors: [
        {
          name: "Master Kim",
          title: "5th Dan Black Belt",
          bio: "Over 20 years of experience teaching Taekwondo, specializing in forms and sparring.",
          image: "https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
          name: "Coach Maria",
          title: "National Team Athlete, SEA Games Medalist",
          bio: "Expert in competition training, coaching students to excel at national and international tournaments.",
          image: "https://images.pexels.com/photos/848618/pexels-photo-848618.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
      ],
      values: [
        { name: "Respect", description: "We show honor and courtesy to instructors, peers, and the community.", icon: "fas fa-handshake" },
        { name: "Perseverance", description: "Continuous effort and dedication lead to mastery and growth.", icon: "fas fa-dumbbell" },
        { name: "Integrity", description: "We uphold honesty and strong moral principles in all we do.", icon: "fas fa-balance-scale" },
        { name: "Indomitable Spirit", description: "Facing challenges with courage and resilience.", icon: "fas fa-fire" },
      ],
    };
  },
};
</script>

<style scoped>
.instructor-card img {
  height: 250px;
  object-fit: cover;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.instructor-card:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
}

.value-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.value-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 128, 0, 0.3);
}
</style>
