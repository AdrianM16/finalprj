<template>
  <div class="container my-5">
    <h1 class="text-center mb-5 text-success">Taekwondo Blog</h1>

    <!-- Blog cards -->
    <div class="row">
      <div
        class="col-md-4"
        v-for="(post, index) in posts"
        :key="index"
      >
        <div class="card shadow-sm mb-4 h-100">
          <img :src="post.image" class="card-img-top" alt="Taekwondo blog image" />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-success">{{ post.title }}</h5>
            <p class="card-text text-muted">{{ truncate(post.excerpt, 100) }}</p>
            <button
              class="btn btn-outline-success mt-auto"
              @click="openPost(post)"
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title">{{ selectedPost.title }}</h5>
            <button
              type="button"
              class="btn-close btn-close-white"
              @click="closeModal"
            ></button>
          </div>
          <div class="modal-body">
            <img
              v-if="selectedPost.image"
              :src="selectedPost.image"
              class="img-fluid rounded mb-3 modal-img"
              alt="Blog full image"
            />
            <p class="lead">{{ selectedPost.content }}</p>
            <p class="text-muted mt-3">
              <small>📅 Published: {{ selectedPost.date }}</small>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Backdrop -->
    <div v-if="showModal" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
export default {
  name: "BlogPage",
  data() {
    return {
      posts: [
        {
          title: "History of Taekwondo",
          excerpt:
            "Taekwondo began in Korea over 2,000 years ago and has evolved into a global Olympic sport...",
          content:
            "Taekwondo originated in Korea and was influenced by ancient martial arts such as Taekkyeon. It emphasizes discipline, respect, and self-defense while promoting health and character development. Today, Taekwondo is practiced worldwide and is celebrated as both a martial art and an Olympic discipline.",
          date: "September 2025",
          image:
            "https://images.pexels.com/photos/4754141/pexels-photo-4754141.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          title: "Benefits of Practicing Taekwondo",
          excerpt:
            "Training in Taekwondo improves physical strength, endurance, and mental discipline...",
          content:
            "Taekwondo provides holistic benefits. Physically, it increases flexibility, cardiovascular health, and endurance. Mentally, it sharpens focus, builds self-confidence, and cultivates discipline. Many practitioners highlight the sense of community and belonging they experience in dojangs (training halls).",
          date: "September 2025",
          image:
            "https://images.pexels.com/photos/8849774/pexels-photo-8849774.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          title: "The Belt Ranking System",
          excerpt:
            "The journey from white belt to black belt represents growth, mastery, and lifelong learning...",
          content:
            "In Taekwondo, belts symbolize progression. Beginners start with white, representing a blank slate, and move through yellow, green, blue, red, and black. Each stage reflects not only skill improvement but also growth in discipline and respect. A black belt signifies mastery but also the start of deeper learning.",
          date: "September 2025",
          image:
            "https://images.pexels.com/photos/8849771/pexels-photo-8849771.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
      ],
      selectedPost: {},
      showModal: false,
    };
  },
  methods: {
    openPost(post) {
      this.selectedPost = post;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },
    truncate(text, length) {
      return text.length > length ? text.substring(0, length) + "..." : text;
    },
  },
};
</script>

<style scoped>
.card-img-top {
  height: 200px;
  object-fit: cover;
}

.modal-img {
  max-height: 300px;
  object-fit: cover;
  width: 100%;
}
</style>
