export const supportRoutes = [
  {
    meta: { title: 'Support' },
    path: '/support',
    name: 'support-send-message',
    component: () => import('~/views/Support/SendMessageToSupport.vue'),
  },
  {
    meta: { title: 'Support Answer' },
    path: '/support/tickets',
    name: 'support-tickets',
    component: () => import('~/views/Support/Tickets.vue'),
  },
  {
    meta: { title: 'Support Chat' },
    path: '/support/chat',
    name: 'support-chat',
    component: () => import('~/views/Support/Chat.vue'),
  }
]
