<script setup>
    // SERVICES LIST FOR CLIENTS
    import { Clock } from "@element-plus/icons-vue"
    import { useRouter } from "vue-router"
    import { useApplicationStore } from "~/stores/application.js"
    import { goToRoute } from "~/scripts/Tools.js"
    import RoundedImage from '~/components/User/RoundedImage.vue';
    import { useFavoritesStore } from "~/stores/favs.js"
    const router = useRouter()
    const app = useApplicationStore()
    const fav = useFavoritesStore()

    const userId = parseInt(router.currentRoute.value.params.user)
    const userLink = router.currentRoute.value.params.link

    if (userLink) {
        app.startUpVendorLink = userLink
    }

    if ((app.services.length === 0 || app.vendor !== userId) && !app.startUpVendorLink) {
        app.getServicesByVendor(userId)
    }

    if (app.services.length === 0 && app.startUpVendorLink) {
        fav.add(app.startUpVendorLink)
        app.getServicesByLink(app.startUpVendorLink)
    }
</script>

<template>
    <div  class="main-container">
        <div  class="user-page-header">
            <RoundedImage :imageUrl="app.vendor?.tg.photo"/>
            <h1>{{ app.vendor?.name }}</h1>
        </div>
        <div class="user-page-content">
            <div v-if="app.vendor">
                <div class="services-item" v-for="category in app.grouped">
                    <h3 :id="category.code"><el-icon style="vertical-align: middle">
                        <span class="circle-icon" :class="category.code"><img width="16" :src="'/icons/' + category.code + '.svg'" alt=""></span></el-icon>
                        {{ category.name }}
                    </h3>

                    <table v-for="(service, index) in category.services">
                        <tbody>
                        <tr @click="goToRoute(`/book/${service.id}`)">
                            <td class="colored" :class="'colored-' + category.code"></td>
                            <td class="name">
                                <div>{{ service?.name }}</div>
                                <div class="time">
                                    <el-icon style="vertical-align: middle"><Clock style="color:rgb(92 178 217);"/>  </el-icon>  <span style="vertical-align: middle"> {{service.duration}} </span>
                                </div>
                            </td>
                            <td class="price">{{service.price}} ₽</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>

<style>
.user-page-header { text-align: center;border-bottom: 1px solid #ccc;}
.user-page-header h1{font-size: 20px; }
</style>
