<script setup>
    import { useApplicationStore } from "~/stores/application.js"
    import { Location, UserFilled } from "@element-plus/icons-vue"
    import { goToRoute } from "~/scripts/Tools.js"
    const app = useApplicationStore()

</script>

<template>
    <el-row
        :gutter="20"
        v-for="(service, index) in app.services"
        justify="center"
        @click="goToRoute(`/services/${service.user.id}`)"
    >
        <el-col :span="3" class="image" style="display: flex; justify-content: center; align-items: center;">
            <div class="ava-rounded">
                <img :src="service.user.tg?.photo" alt="">
            </div>
        </el-col>
        <el-col :span="15" class="name">
            <div style="margin-bottom: 0.2em; margin-top: 0.5em;">
                <el-text size="large" type="primary" style="color: var(--el-color-info-dark-1)">{{ service.name }}</el-text>
            </div>
            <div>
                <el-text>
                    <el-icon style="vertical-align: middle"><UserFilled style="color:rgb(92 178 217);"/></el-icon>
                    @{{ service.user.nickname }}
                </el-text>
            </div>
            <div>
                <el-text type="info" size="small">
                    <el-icon style="vertical-align: middle"><Location style="color:rgb(92 178 217);"/></el-icon>
                    {{ service.city.name }}
                </el-text>
            </div>
        </el-col>
        <el-col :span="6" class="price">
            <el-text>{{ service.price }} ₽</el-text>
        </el-col>
    </el-row>
</template>

<style scoped>
    .ava-rounded { width:35px; height: 35px; border-radius: 50%; overflow: hidden }
    .ava-rounded img {height: 35px; width: 35px;}
</style>
