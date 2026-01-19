import Vue from 'vue'
import VueRouter from 'vue-router'

// Import Views
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import Mission from '../views/Mission.vue'
import Vision from '../views/Vision.vue'
import Login from '../views/Login.vue'
import Signup from '../views/Signup.vue'
import PayrollCalculator from '../views/PayrollCalculator.vue'
import Dashboard from '../views/Dashboard.vue'

Vue.use(VueRouter)

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
    { path: '/payroll', name: 'PayrollCalculator', component: PayrollCalculator },
    { path: '/about', name: 'About', component: About },
    { path: '/contact', name: 'Contact', component: Contact },
    { path: '/mission', name: 'Mission', component: Mission },
    { path: '/vision', name: 'Vision', component: Vision },
    { path: '/login', name: 'Login', component: Login },
    { path: '/signup', name: 'Signup', component: Signup }
]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
})

router.beforeEach((to, from, next) => {
    const loggedIn = localStorage.getItem('user');

    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!loggedIn) {
            next('/login');
        } else {
            next();
        }
    } else {
        next();
    }
});

export default router
