<template>
  <div class="container my-5">
    <h1 class="text-center mb-4 text-success">Contact Us</h1>
    <div class="row">
      
      <!-- Contact Info + Map -->
      <div class="col-md-5 mb-4">
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h4 class="card-title">Get in Touch</h4>
            <p class="card-text">
              Have questions about Taekwondo training, schedules, or events?
              Reach out to us and we’ll be happy to help.
            </p>
            <ul class="list-unstyled mb-3">
              <li><strong>Email:</strong> info@taekwondo.org</li>
              <li><strong>Phone:</strong> +63 912 345 6789</li>
              <li><strong>Location:</strong> Manila, Philippines</li>
            </ul>

            <!-- Google Map under Info -->
            <div class="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7721.91506695325!2d120.984219!3d14.599512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca0d8df85abf%3A0x89c9b55a0635e0d3!2sManila%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1695100000000!5m2!1sen!2sph"
                width="100%"
                height="200"
                style="border:0;"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="col-md-7 mb-4">
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h4 class="card-title mb-3">Send Us a Message</h4>
            <form @submit.prevent="submitForm">
              <div class="form-group mb-3">
                <label for="name">Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  id="name"
                  class="form-control"
                  required
                />
              </div>
              <div class="form-group mb-3">
                <label for="email">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  id="email"
                  class="form-control"
                  required
                />
              </div>
              <div class="form-group mb-3">
                <label for="message">Message</label>
                <textarea
                  v-model="form.message"
                  id="message"
                  rows="4"
                  class="form-control"
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-success w-100">
                Submit
              </button>
            </form>

            <!-- Confirmation Message -->
            <div v-if="submitted" class="alert alert-success mt-3">
              Thank you, {{ form.name }}! Your message has been sent.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ContactPage",
  data() {
    return {
      form: {
        name: "",
        email: "",
        message: "",
      },
      submitted: false,
    };
  },
  methods: {
    submitForm() {
      this.submitted = true;
      setTimeout(() => {
        this.form = { name: "", email: "", message: "" };
        this.submitted = false;
      }, 2000);
    },
  },
};
</script>

<style scoped>
.map-container {
  margin-top: 15px;
}
</style>
