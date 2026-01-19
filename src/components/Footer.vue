<template>
  <footer class="footer-section">
    <b-container>
      <b-row class="py-5">
        <b-col md="4" class="mb-4 mb-md-0">
          <h4 class="text-white mb-3 font-weight-bold">Accord HRM</h4>
          <p class="text-muted">
            Innovating for a better tomorrow. We provide top-notch solutions for businesses worldwide.
          </p>
          <div class="social-icons">
            <a href="#" class="mr-3"><b-icon icon="facebook"></b-icon></a>
            <a href="#" class="mr-3"><b-icon icon="twitter"></b-icon></a>
            <a href="#" class="mr-3"><b-icon icon="linkedin"></b-icon></a>
            <a href="#"><b-icon icon="instagram"></b-icon></a>
          </div>
        </b-col>
        <b-col md="2" cols="6" class="mb-4 mb-md-0">
          <h5 class="text-white mb-3">Company</h5>
          <ul class="list-unstyled">
            <li><router-link to="/about" class="footer-link">About Us</router-link></li>
            <li><router-link to="/mission" class="footer-link">Mission</router-link></li>
            <li><router-link to="/vision" class="footer-link">Vision</router-link></li>
            <li><router-link to="/contact" class="footer-link">Contact</router-link></li>
          </ul>
        </b-col>
        <b-col md="2" cols="6" class="mb-4 mb-md-0">
          <h5 class="text-white mb-3">Services</h5>
          <ul class="list-unstyled">
            <li><a href="#" class="footer-link">Web Development</a></li>
            <li><a href="#" class="footer-link">App Design</a></li>
            <li><a href="#" class="footer-link">Consulting</a></li>
            <li><a href="#" class="footer-link">Marketing</a></li>
          </ul>
        </b-col>
        <b-col md="4">
          <h5 class="text-white mb-3">Newsletter</h5>
          <p class="text-muted small">Subscribe to get the latest news and updates.</p>
          <b-input-group>
            <b-form-input placeholder="Enter your email" class="bg-dark text-white shadow-none" style="border-color: #00d084;"></b-form-input>
            <b-input-group-append>
              <b-button variant="primary">Subscribe</b-button>
            </b-input-group-append>
          </b-input-group>
        </b-col>
      </b-row>
      <hr class="border-secondary" />
      <b-row class="pb-3 text-center text-md-left">
        <b-col md="6">
          <p class="text-muted small mb-0">&copy; 2023 Accord HRM Inc. All rights reserved.</p>
        </b-col>
        <b-col md="6" class="text-md-right">
          <a href="#" class="footer-link small mr-3">Privacy Policy</a>
          <a href="#" class="footer-link small">Terms of Service</a>
        </b-col>
      </b-row>
    </b-container>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.footer-section {
  background-color: #1a1a2e;
  padding-top: 2rem;
  color: #adb5bd;
}

.footer-link {
  color: #adb5bd;
  text-decoration: none;
  transition: color 0.2s;
  display: block;
  margin-bottom: 0.5rem;
}

.footer-link:hover {
  color: #00d084;
  text-decoration: none;
}

.social-icons a {
  color: #adb5bd;
  font-size: 1.2rem;
  transition: color 0.2s;
}

.social-icons a:hover {
  color: #00d084;
}
</style>
