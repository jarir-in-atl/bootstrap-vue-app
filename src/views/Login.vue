<template>
  <div class="auth-page d-flex align-items-center justify-content-center">
    <b-card shadow class="border-0 p-4 auth-card">
      <h3 class="text-center font-weight-bold mb-4">Login</h3>
      <b-form @submit.prevent="onLogin">
        <b-form-group label="Email Address" label-for="login-email">
          <b-form-input id="login-email" v-model="email" type="email" required placeholder="Enter email"></b-form-input>
        </b-form-group>

        <b-form-group label="Password" label-for="login-password">
          <b-form-input id="login-password" v-model="password" type="password" required placeholder="Enter password"></b-form-input>
        </b-form-group>

        <b-form-checkbox v-model="rememberMe" class="mb-3">Remember me</b-form-checkbox>

        <b-button type="submit" variant="primary" block size="lg">
          Login
        </b-button>

        <div class="text-center mt-3">
          <p class="small">Don't have an account? <router-link to="/signup">Sign up</router-link></p>
        </div>
      </b-form>
    </b-card>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
      rememberMe: false
    }
  },
  methods: {
    async onLogin() {
      try {
        const response = await axios.post('http://localhost:3000/login', {
          email: this.email,
          password: this.password
        });
        
        const user = response.data;
        localStorage.setItem('user', JSON.stringify(user));
        this.$root.$emit('login-status-changed');

        this.$bvToast.toast('Login successful!', {
          title: 'Welcome',
          variant: 'success',
          solid: true
        })
        this.$router.push('/dashboard')
      } catch (error) {
        let msg = 'Login failed.';
        if (error.response && error.response.status === 401) {
          msg = 'Invalid email or password';
        } else if (error.response && error.response.data && error.response.data.error) {
          msg = error.response.data.error;
        }
        
        this.$bvToast.toast(msg, {
          title: 'Error',
          variant: 'danger',
          solid: true
        })
      }
    }
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 80vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
.auth-card {
  width: 100%;
  max-width: 400px;
}
</style>
