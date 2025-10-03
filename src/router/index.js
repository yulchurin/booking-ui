import { createRouter, createWebHistory } from "vue-router"
import { baseRoutes } from "./base"
import { scheduleRoutes } from "@/router/schedule.js"
import { legalRoutes } from "@/router/legal.js"
import { bookingRoutes } from "@/router/booking.js"
import { resultRoutes } from "@/router/result.js"
import { home } from "@/router/home.js"
import { vendorRoutes } from "@/router/vendor.js"
import { authRoutes } from "@/router/auth.js"
import { useAuthenticationStore } from "@/stores/auth.js"
import { enrollRoutes } from "@/router/enroll.js"
import { supportRoutes } from "@/router/support.js"
import { useApplicationStore } from "@/stores/application.js"

const routes = [
    ...home,
    ...baseRoutes,
    ...scheduleRoutes,
    ...legalRoutes,
    ...bookingRoutes,
    ...resultRoutes,
    ...vendorRoutes,
    ...authRoutes,
    ...enrollRoutes,
    ...supportRoutes,
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        return savedPosition || { top: 0 }
    },
})

router.beforeEach(async (to) => {
    const auth = useAuthenticationStore()

    const publicPages = [
        "home",
        "home-of-vendor-link",
        "services",
        "login",
        "register",
        "socialite",
        "agreement",
        "book-an-appointment",
        "result-success",
        "result-warning",
        "result-error",
    ]

    const authPages = [
        "login",
        "register",
        "socialite",
    ]

    const authRequired = !publicPages.includes(to.name) && auth.user.id === null

    if (auth.user.id !== null && authPages.includes(to.name)) {
        return "/"
    }

    if (authRequired) {
        return "/login"
    }
})

export default router
