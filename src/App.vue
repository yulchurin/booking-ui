<script setup>
    import BottomMenu from "~/layout/BottomMenu.vue"
    import { useApplicationStore } from "~/stores/application.js"
    import { useAuthenticationStore } from "~/stores/auth.js"
    import { goToRoute } from "~/scripts/Tools.js"

    const app = useApplicationStore()
    app.dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    app.setUpApplication()

    if (app.dark) {
        document.documentElement.classList.add('dark')
    } else {
        document.documentElement.classList.remove('dark')
    }

    const auth = useAuthenticationStore()

    if (window.Telegram?.WebApp?.initData) {
        auth.authWebApp()
    }

    const telegramSettingsButton = window.Telegram.WebApp.SettingsButton

    if (window.Telegram?.WebApp?.initData !== '') {
        telegramSettingsButton.show()
    }

    telegramSettingsButton.onClick(function () {
        goToRoute('/user')
    })

    if (window.Telegram?.WebApp?.initDataUnsafe) {
        app.startUpVendorLink = window.Telegram.WebApp.initDataUnsafe.start_param
        if (app.startUpVendorLink) {
            app.showMenu = false
            goToRoute(`/p/${app.startUpVendorLink}`)
        }
    }

    if (import.meta.env.VITE_APP_ENV === "local") {
        const auth = useAuthenticationStore()
        auth.user = JSON.parse(import.meta.env.VITE_LOCAL_USER)
    }
</script>
<template>
    <div :class="app.showMenu ? 'e60p' : ''">
        <RouterView />
    </div>
    <BottomMenu  />
</template>
