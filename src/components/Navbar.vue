<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="dark" class="shadow-sm custom-navbar">
      <b-navbar-brand to="/" class="font-weight-bold display-font">Accord HRM</b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item to="/" exact-active-class="active">Home</b-nav-item>
          <b-nav-item to="/about" active-class="active">About Us</b-nav-item>
          <b-nav-item to="/mission" active-class="active">Mission</b-nav-item>
          <b-nav-item to="/vision" active-class="active">Vision</b-nav-item>
          <b-nav-item to="/payroll" active-class="active">Payroll Calculator</b-nav-item>
          <b-nav-item to="/contact" active-class="active">Contact Us</b-nav-item>
          <b-nav-item v-if="loggedIn" to="/dashboard" active-class="active">Dashboard</b-nav-item>
        </b-navbar-nav>

        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto">
          <template v-if="!loggedIn">
            <b-button size="sm" variant="light" class="mr-2" to="/login">Login</b-button>
            <b-button size="sm" variant="outline-light" to="/signup">Sign Up</b-button>
          </template>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
export default {
  name: 'AppNavbar',
  data() {
    return {
      loggedIn: false
    };
  },
  created() {
     this.checkLoginStatus();
     this.$root.$on('login-status-changed', () => {
         this.checkLoginStatus();
     });
  },
  methods: {
      checkLoginStatus() {
          this.loggedIn = !!localStorage.getItem('user');
      }
  }
}
</script>

<style scoped>
.custom-navbar {
  padding: 0.8rem 2rem;
  background: linear-gradient(90deg, #1e1e2f 0%, #004d33 100%) !important;
  border-bottom: 3px solid #00d084;
}

.navbar-brand {
  font-size: 1.5rem;
  letter-spacing: 1px;
}

.nav-link {
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #fff !important;
}

.active {
  color: #00d084 !important;
  font-weight: bold;
}
</style>
