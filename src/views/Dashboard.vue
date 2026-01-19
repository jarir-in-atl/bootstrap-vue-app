<template>
  <div class="dashboard-page d-flex align-items-center justify-content-center">
    <b-container>
      <b-row>
        <b-col md="8" offset-md="2" class="text-center">
          <b-card class="border-0 shadow-sm p-5">
            <h1 class="display-4 font-weight-bold text-primary mb-4">Dashboard</h1>
            <div class="mb-5">
                <b-icon icon="clock-history" font-scale="5" class="text-muted mb-3"></b-icon>
                <h3 class="text-muted">Coming Soon</h3>
                <p class="text-muted">We are working hard to bring you an amazing dashboard experience.</p>
            </div>
            <b-button variant="outline-danger" @click="logout">Logout</b-button>
          </b-card>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
export default {
  name: 'DashboardPage',
  methods: {
    logout() {
      localStorage.removeItem('user');
      this.$root.$emit('login-status-changed');
      this.$router.push('/login');
    }
  }
}
</script>

<style scoped>
.dashboard-page {
  min-height: 80vh;
  background-color: #f8f9fa;
}
</style>
