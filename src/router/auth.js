export const authRoutes = [
  {
    meta: { title: 'Hello' },
    path: '/login',
    name: 'login',
    component: () => import('~/views/Startup/Login.vue'),
  },
  {
    meta: { title: 'Hello' },
    path: '/register',
    name: 'register',
    component: () => import('~/views/Startup/Register.vue'),
  },
  {
    meta: { title: 'Hello' },
    path: '/socialite',
    name: 'socialite',
    component: () => import('~/views/Startup/Hello.vue'),
  },
]
