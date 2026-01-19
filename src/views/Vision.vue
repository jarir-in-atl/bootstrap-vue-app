<template>
  <div class="vision-page">
     <div class="vision-header py-5 text-center text-white">
      <h1 class="display-4 font-weight-bold">Our Vision</h1>
    </div>

    <b-container class="py-5">
      <b-row align-v="center">
         <b-col md="6" class="mb-4">
           <b-img src="https://picsum.photos/600/400/?image=106" fluid rounded shadow alt="Future Vision"></b-img>
         </b-col>
         <b-col md="6">
           <h2 class="mb-4">A Future Connected</h2>
           <p class="lead text-muted">
             We envision a world where technology seamlessly integrates into daily life, making it simpler, smarter, and more efficient.
           </p>
           <p>
             Our goal is to be at the forefront of this transformation, leading the way with ethical AI, sustainable development, and user-centric design. We see a future where every business, big or small, has the tools they need to thrive in the digital age.
           </p>
         </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
export default {
  name: 'VisionPage'
}
</script>

<style scoped>
.vision-header {
  background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://picsum.photos/1200/400/?image=1015');
  background-size: cover;
  background-position: center;
}
</style>
