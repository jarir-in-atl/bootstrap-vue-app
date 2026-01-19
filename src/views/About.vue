<template>
  <div class="about-page">
    <b-jumbotron bg-variant="dark" text-variant="white" border-variant="dark" class="mb-0 text-center rounded-0">
      <template #header>About Us</template>
      <template #lead>
        We are a passionate team of developers, designers, and strategists.
      </template>
    </b-jumbotron>

    <b-container class="py-5">
      <b-row>
        <b-col lg="8" class="mx-auto text-center mb-5">
          <h2 class="font-weight-bold mb-3">Our Story</h2>
          <p class="text-muted">
            Founded in 2020, Accord HRM started with a simple mission: to make technology accessible and impactful for everyone. Over the years, we have grown into a global team, but our core values remain the same. We strive for excellence, embrace creativity, and always put our clients first.
          </p>
        </b-col>
      </b-row>

      <b-row align-v="center" class="mb-5">
        <b-col md="6" class="order-md-2">
            <b-img src="https://picsum.photos/600/400/?image=1" fluid rounded shadow alt="Team Working"></b-img>
        </b-col>
        <b-col md="6" class="order-md-1">
          <h3 class="font-weight-bold mb-3">Who We Are</h3>
          <p>
             We are problem solvers. We look at challenges not as obstacles, but as opportunities to innovate. Our team consists of industry experts who bring a wealth of knowledge and experience to every project.
          </p>
          <p>
            Collaboration is at the heart of what we do. We work closely with our clients to ensure that we understand their unique needs and deliver solutions that exceed expectations.
          </p>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>
