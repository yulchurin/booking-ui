export const scheduleRoutes = [
  {
    meta: {
      title: "Schedule",
    },
    path: "/schedule",
    name: "schedule",
    component: () => import("~/views/Schedule/Index.vue"),
  },
  {
    meta: {
      title: "Create Schedule",
    },
    path: "/schedule/create",
    name: "schedule-create",
    component: () => import("~/views/Schedule/Create.vue"),
  },
  {
    meta: {
      title: "Edit Schedule",
    },
    path: "/schedule/edit/:id",
    name: "schedule-edit",
    component: () => import("~/views/Schedule/Edit.vue"),
  },
  {
    meta: {
      title: "Add Exception To Schedule",
    },
    path: "/schedule/exception/:id",
    name: "schedule-exception",
    component: () => import("~/views/Schedule/Exception.vue"),
  },
]
