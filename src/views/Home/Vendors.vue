<script setup>
    import { useApplicationStore } from "~/stores/application.js"
    import { Location, UserFilled } from "@element-plus/icons-vue"
    import { useI18n } from "vue-i18n"
    import { goToRoute } from "~/scripts/Tools.js"

    const app = useApplicationStore()
    const { t } = useI18n()

    function distance(dist) {
        if (! dist) {
            return ''
        }

        let km = Math.round( dist / 1000)

        if (km === 0) {
            return dist + " " + t('services.m')
        }

        return km + " " + t('services.km')
    }
</script>

<template>
    <el-row
        :gutter="20"
        v-for="vendor in app.vendors"
        justify="center"
        @click="goToRoute(`/services/${vendor.id}`)"
        style="margin-bottom: 1em;"
    >
        <el-col :span="6" class="image" style="display: flex; justify-content: center; align-items: center;">
            <div class="ava">
                <img :src="vendor.tg.photo" alt="">
            </div>
        </el-col>
        <el-col :span="18">
            <div style="margin-bottom: 0.2em; margin-top: 0.5em;">
                <el-text size="large" type="primary" style="color: var(--el-color-info-dark-1)">{{ vendor.name }}</el-text>
            </div>
            <div>
                <el-text>
                    <el-icon style="vertical-align: middle"><UserFilled style="color:rgb(92 178 217);"/></el-icon>
                    @{{ vendor.nickname }}
                </el-text>
                <br>
                <el-text>
                    {{ t('services.from') }} {{ Math.min(...vendor.services.map(item => parseInt(item.price))) }} {{ t('services.inCat') }}
                </el-text>
                <el-text>
                    {{ Array.from(new Map(vendor.services.map(item => [item.category.id, item.category])).values()).map(category => category.name).join(", ") }}
                </el-text>
            </div>
            <div>
                <el-text type="info" size="small">
                    <el-icon style="vertical-align: middle"><Location style="color:rgb(92 178 217);"/></el-icon>
                    {{ vendor.services[0]?.address }}
                </el-text>
                <br>
                <el-text type="info" size="small">
                    {{ distance(Math.min(...vendor.services.map(item => parseInt(item.distance)))) }}
                </el-text>
            </div>
        </el-col>
        <el-divider />
    </el-row>
</template>

<style scoped>
    .ava { width:65px; height: 65px; border-radius: 50%; overflow: hidden }
    .ava img {height: 65px; width: 65px;}
</style>
