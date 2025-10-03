export const enrollRoutes = [
  {
    meta: { title: 'Enroll' },
    path: '/enroll',
    name: 'enroll',
    component: () => import('~/views/Startup/Enroll/Enrollment.vue'),
  }
]
