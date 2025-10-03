<script setup>
    import Header from '~/views/Home/Header.vue'
    import Locator from "~/views/Home/Locator.vue"
    import Favorites from "~/views/Home/Favorites.vue"
    import Vendors from "~/views/Home/Vendors.vue"
    import { onMounted } from "vue"
    import { useApplicationStore } from "~/stores/application.js"

    const app = useApplicationStore()

    onMounted(() => {
        window.Telegram.WebApp.SecondaryButton.hide()
        app.showMenu = true
    })
</script>

<template>
    <div class="main-container" >
        <Header />
        <Locator />
        <Favorites />
        <Vendors />
    </div>
</template>
