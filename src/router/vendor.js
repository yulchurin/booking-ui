export const vendorRoutes = [
  {
    meta: { title: 'My Services As Vendor' },
    path: '/my/services',
    name: 'my-services',
    component: () => import('~/views/Vendor/Services.vue'),
  },
  {
    meta: { title: 'ServiceEdit' },
    path: '/my/service/:id?',
    name: 'edit-my-service',
    component: () => import('~/views/Vendor/EditService.vue'),
  },
]
