<template>
  <div class="mission-page">
    <div class="mission-header py-5 text-center text-white">
      <h1 class="display-4 font-weight-bold">Our Mission</h1>
    </div>

    <b-container class="py-5">
      <b-row class="justify-content-center">
        <b-col md="8" class="text-center">
          <p class="lead">
            To empower businesses and individuals through innovative technology, fostering a world where digital solutions create real-world impact.
          </p>
          <hr class="my-5">
        </b-col>
      </b-row>
      
      <b-row>
        <b-col md="4" class="text-center mb-4">
          <b-card bg-variant="light" class="h-100 border-0 shadow-sm">
            <b-icon icon="heart-fill" variant="danger" font-scale="3" class="mb-3"></b-icon>
            <h4>Passion</h4>
            <p>We love what we do and it shows in our work.</p>
          </b-card>
        </b-col>
        <b-col md="4" class="text-center mb-4">
          <b-card bg-variant="light" class="h-100 border-0 shadow-sm">
            <b-icon icon="lightbulb-fill" variant="warning" font-scale="3" class="mb-3"></b-icon>
            <h4>Innovation</h4>
            <p>We constantly push the boundaries of what is possible.</p>
          </b-card>
        </b-col>
        <b-col md="4" class="text-center mb-4">
          <b-card bg-variant="light" class="h-100 border-0 shadow-sm">
            <b-icon icon="gem" variant="primary" font-scale="3" class="mb-3"></b-icon>
            <h4>Quality</h4>
            <p>We never settle for anything less than perfection.</p>
          </b-card>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
export default {
  name: 'MissionPage'
}
</script>

<style scoped>
.mission-header {
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://picsum.photos/1200/400/?image=1050');
  background-size: cover;
  background-position: center;
}
</style>
