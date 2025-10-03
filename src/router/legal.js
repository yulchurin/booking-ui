export const legalRoutes = [
  {
    meta: {
      title: "Agreement",
    },
    path: "/agreement",
    name: "agreement",
    component: () => import("~/views/Startup/Legal/Agreement.vue"),
  },
  {
    meta: {
      title: "Personal Information Agreement",
    },
    path: "/agreement/personal",
    name: "agreement-personal",
    component: () => import("~/views/Startup/Legal/PrivacyPolicy.vue"),
  },
]
