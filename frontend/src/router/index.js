import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '../views/Login.vue'
import AdminIndex from '../views/admin/Index.vue'
import TeacherIndex from '../views/teacher/Index.vue'
import StudentIndex from '../views/student/Index.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/admin/index',
    name: 'AdminIndex',
    component: AdminIndex
  },
  {
    path: '/teacher/index',
    name: 'TeacherIndex',
    component: TeacherIndex
  },
  {
    path: '/student/index',
    name: 'StudentIndex',
    component: StudentIndex
  }
]

const router = new VueRouter({
  routes
})

export default router