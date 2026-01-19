<template>
  <div class="auth-page d-flex align-items-center justify-content-center">
    <b-card shadow class="border-0 p-4 auth-card">
      <h3 class="text-center font-weight-bold mb-4">Sign Up</h3>
      <b-form @submit.prevent="onSignup">
         <b-form-group label="Full Name" label-for="signup-name">
          <b-form-input id="signup-name" v-model="form.name" required placeholder="Enter full name"></b-form-input>
        </b-form-group>

        <b-form-group label="Email Address" label-for="signup-email">
          <b-form-input id="signup-email" v-model="form.email" type="email" required placeholder="Enter email"></b-form-input>
        </b-form-group>

        <b-form-group label="Password" label-for="signup-password">
          <b-form-input id="signup-password" v-model="form.password" type="password" required placeholder="Enter password"></b-form-input>
        </b-form-group>
        
         <b-form-group label="Confirm Password" label-for="signup-confirm">
          <b-form-input id="signup-confirm" v-model="form.confirmPassword" type="password" required placeholder="Confirm password"></b-form-input>
        </b-form-group>

        <b-button type="submit" variant="success" block size="lg" :disabled="loading">
            <span v-if="loading"><b-spinner small></b-spinner> Creating Account...</span>
            <span v-else>Sign Up</span>
        </b-button>

        <div class="text-center mt-3">
          <p class="small">Already have an account? <router-link to="/login">Login</router-link></p>
        </div>
      </b-form>
    </b-card>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'SignupPage',
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      loading: false
    }
  },
  methods: {
    async onSignup() {
      if (this.form.password !== this.form.confirmPassword) {
        this.$bvToast.toast('Passwords do not match', {
          title: 'Error',
          variant: 'danger',
          solid: true
        })
        return
      }

      this.loading = true;

      try {
        const newUser = {
          name: this.form.name,
          email: this.form.email,
          password: this.form.password
        };

        await axios.post('http://localhost:3000/register', newUser);

        this.$bvToast.toast('Account created successfully!', {
          title: 'Success',
          variant: 'success',
          solid: true
        })
        
        this.$router.push('/login')
      } catch (error) {
         console.error('Signup Error:', error);
         let msg = 'Signup failed.';
         
         if (error.response) {
           // The server responded with a status code outside of 2xx
           if (error.response.data && error.response.data.error) {
             msg = error.response.data.error;
           }
         } else if (error.request) {
           // The request was made but no response was received
           msg = 'Signup failed. The server is not responding. Please ensure "npm run api" is running.';
         }
         
         this.$bvToast.toast(msg, {
          title: 'Error',
          variant: 'danger',
          solid: true
        })
      } finally {
        this.loading = false;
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
