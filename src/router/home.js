export const home = [
  {
    meta: { title: "Hello" },
    path: "/hello",
    name: "hello",
    component: () => import("~/views/Startup/Hello.vue"),
  },
  {
    meta: {
      title: "Home",
    },
    path: "/",
    name: "home",
    // component: () => import("~/views/IndexPage/Index.vue"),
    component: () => import("~/views/Home/Index.vue"),
  },
  {
    meta: {
      title: "Home of link",
    },
    path: "/p/:link",
    name: "home-of-vendor-link",
    component: () => import("~/views/Home/ServiceList.vue"),
  },
  {
    meta: {
      title: "Services To Book",
    },
    path: "/services/:user",
    name: "services",
    component: () => import("~/views/Home/ServiceList.vue"),
  },
]
