<template>
  <div class="container my-5">
    <h1 class="text-center mb-5 text-success">Taekwondo Gallery</h1>

    <!-- Gallery grid -->
    <div class="row g-4">
      <div
        v-for="(item, index) in galleryItems"
        :key="index"
        class="col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card shadow-sm h-100 border-0 gallery-card">
          <img
            :src="item.image"
            class="card-img-top gallery-img"
            :alt="item.title"
          />
          <div class="card-body text-center">
            <h6 class="card-title text-success fw-bold">{{ item.title }}</h6>
            <p class="card-text text-muted small">{{ item.caption }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Info section -->
    <div class="mt-5 text-center">
      <h2 class="text-success mb-3">Why a Gallery?</h2>
      <p class="lead text-muted px-3">
        The Taekwondo Gallery showcases the spirit, discipline, and passion of practitioners worldwide.
        From traditional training to international competitions, these moments capture the journey of martial artists.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "GalleryPage",
  data() {
    return {
      galleryItems: [
        {
          title: "Traditional Forms (Poomsae)",
          caption: "Precision and discipline in every movement.",
          image:
            "https://taekwondoking.com/wp-content/uploads/2024/02/List-of-All-TKD-FormsTaekwondo-Forms-Poomsae.webp",
        },
        {
          title: "Sparring Session",
          caption: "Training with partners to sharpen reflexes.",
          image:
            "https://i.ytimg.com/vi/z5HoTNmLjUA/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgUihGMA8%3D&rs=AOn4CLCF1ykzTDwgwtHpxjYmjkS7dW0q4w",
        },
        {
          title: "Belt Ceremony",
          caption: "Celebrating progress in the journey of learning.",
          image:
            "https://sammamishindependent.com/wp-content/uploads/2022/06/Amy-Everson-Taekwondo-1200x900.jpg",
        },
        {
          title: "Kids in Training",
          caption: "Building confidence and discipline at an early age.",
          image:
            "https://akulatkd.com/wp-content/uploads/2023/02/Parents-Guide-to-Taekwondo-600-%C3%97-300-px.png",
        },
        {
          title: "Olympic Stage",
          caption: "Taekwondo as an official Olympic sport.",
          image:
            "https://cloudfront-us-east-2.images.arcpublishing.com/reuters/SU66QMK7QVJBXE76L4EU275XFU.jpg",
        },
        {
          title: "Breaking Boards",
          caption: "Power and precision demonstrated in board breaking.",
          image:
            "http://centurymartialarts.com/cdn/shop/collections/break-boards-451750.jpg?v=1732197933",
        },
        {
          title: "Team Demonstration",
          caption: "Unity and synchronization in martial arts display.",
          image:
            "https://www.worldtaekwondo.org/wp-content/uploads/2016/08/시범단-시범1.jpg",
        },
        {
          title: "Meditation & Respect",
          caption: "Martial arts also teach humility and focus.",
          image:
            "https://tkdkims.com/wp-content/uploads/2023/01/Class-Respect.jpg",
        },
      ],
    };
  },
};
</script>

<style scoped>
.gallery-img {
  height: 200px;
  object-fit: cover;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  transition: transform 0.3s ease;
}

.gallery-card:hover .gallery-img {
  transform: scale(1.05);
}

.gallery-card {
  border-radius: 12px;
  overflow: hidden;
  transition: box-shadow 0.3s ease;
}

.gallery-card:hover {
  box-shadow: 0 8px 20px rgba(0, 128, 0, 0.3);
}
</style>
