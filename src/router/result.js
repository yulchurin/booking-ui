export const resultRoutes = [
  {
    meta: { title: "Success" },
    path: "/result/success/:where?",
    name: "result-success",
    component: () => import("~/views/Result/Success.vue"),
  },
  {
    meta: { title: "Warning" },
    path: "/result/warning",
    name: "result-warning",
    component: () => import("~/views/Result/Warning.vue"),
  },
  {
    meta: { title: "Error" },
    path: "/result/error",
    name: "result-error",
    component: () => import("~/views/Result/Error.vue"),
  },
]
