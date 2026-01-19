<template>
  <div class="contact-page">
     <b-container class="py-5">
       <b-row class="justify-content-center">
         <b-col lg="8">
           <b-card shadow class="border-0 p-4">
             <h2 class="text-center font-weight-bold mb-4">Contact Us</h2>
             <b-form @submit.prevent="onSubmit">
                <b-row>
                  <b-col md="6">
                    <b-form-group label="Name" label-for="input-name">
                      <b-form-input id="input-name" v-model="form.name" required placeholder="Your Name"></b-form-input>
                    </b-form-group>
                  </b-col>
                   <b-col md="6">
                    <b-form-group label="Email" label-for="input-email">
                      <b-form-input id="input-email" v-model="form.email" type="email" required placeholder="Your Email"></b-form-input>
                    </b-form-group>
                  </b-col>
                </b-row>

                <b-form-group label="Subject" label-for="input-subject">
                   <b-form-input id="input-subject" v-model="form.subject" required placeholder="Subject"></b-form-input>
                </b-form-group>

                <b-form-group label="Message" label-for="input-message">
                   <b-form-textarea id="input-message" v-model="form.message" rows="5" required placeholder="Your Message"></b-form-textarea>
                </b-form-group>

                <div class="text-center">
                   <b-button type="submit" variant="primary" size="lg" :disabled="loading">
                     <span v-if="loading"><b-spinner small></b-spinner> Sending...</span>
                     <span v-else>Send Message</span>
                   </b-button>
                </div>
             </b-form>
           </b-card>
         </b-col>
       </b-row>
     </b-container>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'ContactPage',
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      loading: false
    }
  },
  methods: {
    async onSubmit() {
      this.loading = true;
      try {
        await axios.post('http://localhost:3000/messages', this.form);
        
        this.$bvToast.toast('Message sent successfully!', {
          title: 'Success',
          variant: 'success',
          solid: true
        })

        // Reset form
        this.form.name = ''
        this.form.email = ''
        this.form.subject = ''
        this.form.message = ''
      } catch (error) {
         console.error(error);
         this.$bvToast.toast('Failed to send message. Is the API server running?', {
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
.contact-page {
  background-color: #f8f9fa;
  min-height: 80vh;
}
</style>
