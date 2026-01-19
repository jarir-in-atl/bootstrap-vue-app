<template>
  <div class="home">
    <!-- Hero Carousel -->
    <b-carousel
      id="hero-carousel"
      v-model="slide"
      :interval="4000"
      controls
      indicators
      background="#ababab"
      img-width="1024"
      img-height="480"
      style="text-shadow: 1px 1px 2px #333;"
      @sliding-start="onSlideStart"
      @sliding-end="onSlideEnd"
    >
      <!-- Slide 1 -->
      <b-carousel-slide
        caption="Welcome to Accord HRM"
        text="Building the future with cutting-edge technology."
        img-src="https://picsum.photos/1024/480/?image=52"
      ></b-carousel-slide>

      <!-- Slide 2 -->
      <b-carousel-slide
        caption="Innovative Solutions"
        text="We provide top-tier software solutions for your business."
        img-src="https://picsum.photos/1024/480/?image=54"
      ></b-carousel-slide>

      <!-- Slide 3 -->
      <b-carousel-slide
        caption="Global Reach"
        text="Connecting people and businesses across the globe."
        img-src="https://picsum.photos/1024/480/?image=58"
      ></b-carousel-slide>
    </b-carousel>

    <!-- Features Section -->
    <b-container class="my-5">
      <b-row class="text-center">
        <b-col md="4" class="mb-4">
          <b-card class="border-0 shadow-sm h-100 feature-card">
            <b-icon icon="lightning-fill" font-scale="3" variant="primary" class="mb-3"></b-icon>
            <h4 class="font-weight-bold">Fast Performance</h4>
            <b-card-text>
              Our applications are optimized for speed and efficiency, ensuring the best user experience.
            </b-card-text>
          </b-card>
        </b-col>
        <b-col md="4" class="mb-4">
          <b-card class="border-0 shadow-sm h-100 feature-card">
            <b-icon icon="shield-lock-fill" font-scale="3" variant="secondary" class="mb-3"></b-icon>
            <h4 class="font-weight-bold">Secure Data</h4>
            <b-card-text>
              We prioritize security, keeping your data safe with industry-standard encryption.
            </b-card-text>
          </b-card>
        </b-col>
        <b-col md="4" class="mb-4">
          <b-card class="border-0 shadow-sm h-100 feature-card">
            <b-icon icon="people-fill" font-scale="3" variant="primary" class="mb-3"></b-icon>
            <h4 class="font-weight-bold">Customer Focused</h4>
            <b-card-text>
              Our team represents a diverse collective of thinkers and doers, dedicated to your success.
            </b-card-text>
          </b-card>
        </b-col>
      </b-row>
    </b-container>

    <!-- Content Section -->
    <section class="bg-light py-5">
      <b-container>
        <b-row align-v="center">
          <b-col md="6" class="mb-4 mb-md-0">
            <b-img src="https://picsum.photos/600/400/?image=84" fluid rounded shadow alt="About Image"></b-img>
          </b-col>
          <b-col md="6">
            <h2 class="mb-4 font-weight-bold">Transforming Ideas into Reality</h2>
            <p class="lead text-muted">
              At Accord HRM, we believe in the power of innovation. We take your ideas and turn them into robust, scalable, and beautiful digital products.
            </p>
            <p>
              Whether you are a startup looking to make your mark or an established enterprise seeking digital transformation, we have the expertise to help you succeed.
            </p>
            <b-button variant="dark" to="/about" class="mt-3">Learn More</b-button>
          </b-col>
        </b-row>
      </b-container>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      slide: 0,
      sliding: null
    }
  },
  methods: {
    onSlideStart() {
      this.sliding = true
    },
    onSlideEnd() {
      this.sliding = false
    }
  }
}
</script>

<style scoped>
.feature-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 .5rem 1rem rgba(0,0,0,.15) !important;
}
</style>
