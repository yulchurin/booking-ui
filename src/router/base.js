export const baseRoutes = [
  {
    meta: {
      title: 'Текущий Пользователь',
    },
    path: '/user',
    name: 'user',
    component: () => import('~/views/Profile/Profile.vue'),
  },
  {
    meta: {
      title: 'Edit Profile',
    },
    path: '/user/edit',
    name: 'user-edit',
    component: () => import('~/views/Profile/EditProfile.vue'),
  }
];
